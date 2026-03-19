/**
 * Chat Security Filter Extension
 * Main entry point for the VS Code extension
 */

import * as vscode from 'vscode';
import { SecurityFilter } from './securityFilter';

let securityFilter: SecurityFilter;
let isFilterEnabled = true;

/**
 * Extension activation
 */
export function activate(context: vscode.ExtensionContext) {
  console.log('Chat Security Filter extension is now active!');

  // Initialize security filter
  securityFilter = new SecurityFilter();

  // Register chat participant
  const participant = vscode.chat.createChatParticipant(
    'chat-security-filter.secure-chat',
    handleChatRequest
  );

  // Set participant properties
  participant.iconPath = new vscode.ThemeIcon('shield');

  // Register commands
  const toggleCommand = vscode.commands.registerCommand(
    'chatSecurityFilter.toggleFilter',
    toggleSecurityFilter
  );

  const settingsCommand = vscode.commands.registerCommand(
    'chatSecurityFilter.showSettings',
    showSecuritySettings
  );

  // Listen for configuration changes
  const configListener = vscode.workspace.onDidChangeConfiguration(e => {
    if (e.affectsConfiguration('chatSecurityFilter')) {
      securityFilter.updateConfig();
      vscode.window.showInformationMessage('Security Filter settings updated');
    }
  });

  // Add to subscriptions for cleanup
  context.subscriptions.push(
    participant,
    toggleCommand,
    settingsCommand,
    configListener
  );

  // Show welcome message
  vscode.window.showInformationMessage(
    'Chat Security Filter is active. Your chat messages will be scanned for sensitive information.'
  );
}

/**
 * Chat request handler - intercepts and filters chat messages
 */
async function handleChatRequest(
  request: vscode.ChatRequest,
  context: vscode.ChatContext,
  stream: vscode.ChatResponseStream,
  token: vscode.CancellationToken
): Promise<void> {
  try {
    const config = vscode.workspace.getConfiguration('chatSecurityFilter');
    const enabled = config.get<boolean>('enabled', true);

    // Handle special commands
    if (request.command === 'scan') {
      await handleScanCommand(request, stream);
      return;
    }

    if (request.command === 'configure') {
      await handleConfigureCommand(stream);
      return;
    }

    // If filter is disabled, pass through
    if (!enabled || !isFilterEnabled) {
      stream.markdown('⚠️ Security filter is currently disabled.\n\n');
      stream.markdown(`Your query: "${request.prompt}"\n\n`);
      stream.markdown('*Enable the filter in settings to scan for sensitive information.*');
      return;
    }

    // Scan the user's prompt
    stream.progress('Scanning for sensitive information...');
    const filterResult = securityFilter.scanAndFilter(request.prompt);

    // Check if we should block the message
    if (securityFilter.shouldBlockMessage(filterResult.detections)) {
      stream.markdown('## 🛑 Message Blocked\n\n');
      stream.markdown(
        'Your message contains sensitive information and has been blocked from being sent to the AI model.\n\n'
      );
      stream.markdown(securityFilter.generateDetectionSummary(filterResult.detections));
      stream.markdown('\n\n**Detected items:**\n');
      
      for (const detection of filterResult.detections) {
        for (const match of detection.matches) {
          stream.markdown(`- \`${securityFilter['maskString'](match)}\` (${detection.pattern.name})\n`);
        }
      }

      stream.button({
        command: 'chatSecurityFilter.showSettings',
        title: '⚙️ Change Settings'
      });

      return;
    }

    // Show detection results
    if (filterResult.detections.length > 0) {
      const showNotifications = config.get<boolean>('showNotifications', true);
      
      stream.markdown('## ✅ Security Scan Complete\n\n');
      stream.markdown(securityFilter.generateDetectionSummary(filterResult.detections));
      stream.markdown('\n\n**Your filtered message:**\n\n');
      stream.markdown(`> ${filterResult.filtered}\n\n`);
      stream.markdown('---\n\n');
      stream.markdown(
        `✨ **${filterResult.detections.length}** sensitive item(s) were automatically redacted before processing.\n\n`
      );

      if (showNotifications) {
        vscode.window.showWarningMessage(
          `Security Filter: Found ${filterResult.detections.length} sensitive item(s) in your message`,
          'View Details',
          'Disable Notifications'
        ).then(selection => {
          if (selection === 'Disable Notifications') {
            config.update('showNotifications', false, vscode.ConfigurationTarget.Global);
          }
        });
      }

      // Here you would normally send the filtered prompt to the actual AI model
      // For demonstration, we'll just acknowledge the filtered input
      stream.markdown('**Note:** In a production version, the filtered message would be sent to your AI model here.\n\n');
      stream.markdown('To test with actual AI integration, you would:\n');
      stream.markdown('1. Use `request.model` to access the language model\n');
      stream.markdown('2. Send the `filterResult.filtered` text instead of the original prompt\n');
      stream.markdown('3. Stream the AI response back to the user\n');

    } else {
      stream.markdown('## ✅ No Sensitive Information Detected\n\n');
      stream.markdown('Your message is safe to send to the AI model.\n\n');
      stream.markdown(`**Your query:** "${request.prompt}"\n\n`);
      stream.markdown('---\n\n');
      stream.markdown('*No credentials, infrastructure details, or personal information found.*');
    }

  } catch (error) {
    stream.markdown('## ❌ Error\n\n');
    stream.markdown(`An error occurred while processing your request: ${error}`);
    console.error('Chat Security Filter error:', error);
  }
}

/**
 * Handle the /scan command - scan text without AI processing
 */
async function handleScanCommand(
  request: vscode.ChatRequest,
  stream: vscode.ChatResponseStream
): Promise<void> {
  if (!request.prompt || request.prompt.trim().length === 0) {
    stream.markdown('## 🔍 Text Scanner\n\n');
    stream.markdown('**Usage:** `@secure /scan <your text to scan>`\n\n');
    stream.markdown('This command scans text for sensitive information without sending it to any AI model.\n\n');
    stream.markdown('**Example:**\n');
    stream.markdown('```\n@secure /scan My AWS key is AKIAIOSFODNN7EXAMPLE\n```');
    return;
  }

  stream.progress('Scanning text...');
  const filterResult = securityFilter.scanAndFilter(request.prompt);

  stream.markdown('## 🔍 Security Scan Results\n\n');

  if (filterResult.detections.length === 0) {
    stream.markdown('✅ **No sensitive information detected**\n\n');
    stream.markdown('Your text appears to be safe.');
  } else {
    stream.markdown(`⚠️ **Found ${filterResult.detections.length} potential issue(s)**\n\n`);
    stream.markdown(securityFilter.generateDetectionSummary(filterResult.detections));
    stream.markdown('\n\n**Details:**\n\n');

    for (const detection of filterResult.detections) {
      stream.markdown(`### ${detection.pattern.name}\n`);
      stream.markdown(`- **Severity:** ${detection.pattern.severity}\n`);
      stream.markdown(`- **Category:** ${detection.pattern.category}\n`);
      stream.markdown(`- **Count:** ${detection.matches.length}\n`);
      stream.markdown(`- **Description:** ${detection.pattern.description}\n\n`);
    }

    stream.markdown('\n**Redacted version:**\n\n');
    stream.markdown(`\`\`\`\n${filterResult.filtered}\n\`\`\`\n`);
  }
}

/**
 * Handle the /configure command - show configuration options
 */
async function handleConfigureCommand(
  stream: vscode.ChatResponseStream
): Promise<void> {
  const config = vscode.workspace.getConfiguration('chatSecurityFilter');

  stream.markdown('## ⚙️ Security Filter Configuration\n\n');
  stream.markdown('**Current Settings:**\n\n');
  stream.markdown(`- **Enabled:** ${config.get('enabled')}\n`);
  stream.markdown(`- **Block on Detection:** ${config.get('blockOnDetection')}\n`);
  stream.markdown(`- **Show Notifications:** ${config.get('showNotifications')}\n`);
  stream.markdown(`- **Detection Level:** ${config.get('detectionLevel')}\n\n`);

  stream.markdown('**Available Settings:**\n\n');
  stream.markdown('1. **enabled** - Enable/disable automatic security filtering\n');
  stream.markdown('2. **blockOnDetection** - Block messages with detected credentials (vs. auto-redact)\n');
  stream.markdown('3. **showNotifications** - Show notifications when credentials are detected\n');
  stream.markdown('4. **detectionLevel** - Detection sensitivity: low, medium, or high\n\n');

  stream.button({
    command: 'workbench.action.openSettings',
    title: '⚙️ Open Settings',
    arguments: ['chatSecurityFilter']
  });
}

/**
 * Toggle security filter on/off
 */
function toggleSecurityFilter(): void {
  isFilterEnabled = !isFilterEnabled;
  const status = isFilterEnabled ? 'enabled' : 'disabled';
  vscode.window.showInformationMessage(`Security Filter ${status}`);
}

/**
 * Show security settings
 */
function showSecuritySettings(): void {
  vscode.commands.executeCommand('workbench.action.openSettings', 'chatSecurityFilter');
}

/**
 * Extension deactivation
 */
export function deactivate() {
  console.log('Chat Security Filter extension is now deactivated');
}
