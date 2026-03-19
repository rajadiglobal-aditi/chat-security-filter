/**
 * Security Filter for detecting and redacting sensitive information
 */

import * as vscode from 'vscode';
import {
  DETECTION_PATTERNS,
  DetectionPattern,
  DetectionResult,
  calculateEntropy,
  HIGH_ENTROPY_THRESHOLD
} from './detectionPatterns';

export interface FilterResult {
  filtered: string;
  detections: DetectionResult[];
  hasHighRiskDetections: boolean;
  originalLength: number;
  filteredLength: number;
}

export interface FilterOptions {
  redactStyle: 'mask' | 'remove' | 'placeholder';
  enableEntropyDetection: boolean;
  minEntropyLength: number;
}

export class SecurityFilter {
  private config: vscode.WorkspaceConfiguration;

  constructor() {
    this.config = vscode.workspace.getConfiguration('chatSecurityFilter');
  }

  /**
   * Main method to scan and filter text for sensitive information
   */
  public scanAndFilter(text: string, options?: Partial<FilterOptions>): FilterResult {
    const defaultOptions: FilterOptions = {
      redactStyle: 'mask',
      enableEntropyDetection: true,
      minEntropyLength: 20
    };

    const filterOpts = { ...defaultOptions, ...options };
    let filteredText = text;
    const allDetections: DetectionResult[] = [];

    // Scan for all patterns
    for (const pattern of DETECTION_PATTERNS) {
      const detectionLevel = this.config.get<string>('detectionLevel', 'medium');
      
      // Skip low severity patterns if detection level is high
      if (detectionLevel === 'high' && pattern.severity === 'low') {
        continue;
      }

      const matches = this.findMatches(text, pattern);
      if (matches.matches.length > 0) {
        allDetections.push(matches);
        filteredText = this.redactMatches(filteredText, matches, filterOpts.redactStyle);
      }
    }

    // Entropy-based detection for unknown high-entropy strings
    if (filterOpts.enableEntropyDetection) {
      const entropyDetections = this.detectHighEntropyStrings(
        text,
        filterOpts.minEntropyLength
      );
      if (entropyDetections.matches.length > 0) {
        allDetections.push(entropyDetections);
        filteredText = this.redactMatches(
          filteredText,
          entropyDetections,
          filterOpts.redactStyle
        );
      }
    }

    const hasHighRiskDetections = allDetections.some(
      d => d.pattern.severity === 'high'
    );

    return {
      filtered: filteredText,
      detections: allDetections,
      hasHighRiskDetections,
      originalLength: text.length,
      filteredLength: filteredText.length
    };
  }

  /**
   * Find all matches for a given pattern
   */
  private findMatches(text: string, pattern: DetectionPattern): DetectionResult {
    const matches: string[] = [];
    const positions: Array<{ start: number; end: number }> = [];
    let match;

    // Reset regex state
    pattern.pattern.lastIndex = 0;

    while ((match = pattern.pattern.exec(text)) !== null) {
      matches.push(match[0]);
      positions.push({
        start: match.index,
        end: match.index + match[0].length
      });

      // Prevent infinite loops with zero-width matches
      if (match.index === pattern.pattern.lastIndex) {
        pattern.pattern.lastIndex++;
      }
    }

    return { pattern, matches, positions };
  }

  /**
   * Redact matches from text based on redaction style
   */
  private redactMatches(
    text: string,
    detection: DetectionResult,
    style: 'mask' | 'remove' | 'placeholder'
  ): string {
    let result = text;

    // Process matches in reverse order to maintain positions
    for (let i = detection.positions.length - 1; i >= 0; i--) {
      const pos = detection.positions[i];
      const original = detection.matches[i];
      let replacement: string;

      switch (style) {
        case 'mask':
          replacement = this.maskString(original);
          break;
        case 'remove':
          replacement = '';
          break;
        case 'placeholder':
          replacement = `[REDACTED:${detection.pattern.name}]`;
          break;
      }

      result = result.substring(0, pos.start) + replacement + result.substring(pos.end);
    }

    return result;
  }

  /**
   * Mask a string with asterisks, showing first and last few characters
   */
  private maskString(str: string): string {
    if (str.length <= 8) {
      return '*'.repeat(str.length);
    }
    
    const visibleChars = Math.min(3, Math.floor(str.length * 0.2));
    const start = str.substring(0, visibleChars);
    const end = str.substring(str.length - visibleChars);
    const middle = '*'.repeat(str.length - (visibleChars * 2));
    
    return `${start}${middle}${end}`;
  }

  /**
   * Detect high-entropy strings that might be tokens or secrets
   */
  private detectHighEntropyStrings(
    text: string,
    minLength: number
  ): DetectionResult {
    const matches: string[] = [];
    const positions: Array<{ start: number; end: number }> = [];

    // Match word-like sequences (alphanumeric + common special chars)
    const wordPattern = /[A-Za-z0-9_\-+/=]{20,}/g;
    let match;

    while ((match = wordPattern.exec(text)) !== null) {
      const candidate = match[0];
      
      // Skip if already caught by other patterns
      const alreadyDetected = DETECTION_PATTERNS.some(p => 
        p.pattern.test(candidate)
      );
      
      if (!alreadyDetected && candidate.length >= minLength) {
        const entropy = calculateEntropy(candidate);
        
        if (entropy >= HIGH_ENTROPY_THRESHOLD) {
          matches.push(candidate);
          positions.push({
            start: match.index,
            end: match.index + candidate.length
          });
        }
      }
    }

    return {
      pattern: {
        name: 'High Entropy String',
        pattern: /.*/,
        description: 'Potential secret detected via entropy analysis',
        severity: 'medium',
        category: 'credential'
      },
      matches,
      positions
    };
  }

  /**
   * Generate a human-readable summary of detections
   */
  public generateDetectionSummary(detections: DetectionResult[]): string {
    if (detections.length === 0) {
      return 'No sensitive information detected.';
    }

    const summary: string[] = ['⚠️  Sensitive Information Detected:\n'];
    
    const byCategory = new Map<string, DetectionResult[]>();
    for (const detection of detections) {
      const category = detection.pattern.category;
      if (!byCategory.has(category)) {
        byCategory.set(category, []);
      }
      byCategory.get(category)!.push(detection);
    }

    for (const [category, items] of byCategory) {
      summary.push(`\n${category.toUpperCase()}:`);
      for (const item of items) {
        summary.push(`  • ${item.pattern.name}: ${item.matches.length} instance(s)`);
      }
    }

    return summary.join('\n');
  }

  /**
   * Check if message should be blocked based on detections
   */
  public shouldBlockMessage(detections: DetectionResult[]): boolean {
    const blockOnDetection = this.config.get<boolean>('blockOnDetection', false);
    
    if (!blockOnDetection) {
      return false;
    }

    // Block if any high-severity detections found
    return detections.some(d => d.pattern.severity === 'high');
  }

  /**
   * Update configuration
   */
  public updateConfig(): void {
    this.config = vscode.workspace.getConfiguration('chatSecurityFilter');
  }
}
