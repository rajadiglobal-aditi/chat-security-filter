# Development Guide for Java/Python Developers

> 🎓 A guide specifically for developers coming from Java, Python, or Go backgrounds to work with TypeScript and VS Code extensions.

## 🔄 Language Comparison Quick Reference

### Java → TypeScript

| Java | TypeScript | Notes |
|------|------------|-------|
| `public class MyClass` | `export class MyClass` | Classes work similarly |
| `String name` | `name: string` | Type annotations are optional |
| `List<String>` | `string[]` or `Array<string>` | Arrays are built-in |
| `Map<String, Integer>` | `Map<string, number>` | Similar Map API |
| `interface MyInterface` | `interface MyInterface` | Nearly identical |
| `@Override` | Not needed | Duck typing |
| `try-catch` | `try-catch` | Same syntax |
| `synchronized` | Not applicable | Use async/await |
| `System.out.println()` | `console.log()` | Similar purpose |
| `null` | `null` or `undefined` | Two "empty" values |

### Python → TypeScript

| Python | TypeScript | Notes |
|--------|------------|-------|
| `def my_func():` | `function myFunc() {}` | Different syntax |
| `my_list = [1, 2, 3]` | `const myList = [1, 2, 3]` | Similar arrays |
| `my_dict = {"a": 1}` | `const myDict = {a: 1}` | Objects as dictionaries |
| `with open(f) as file:` | Manual try-finally | No context managers |
| `lambda x: x * 2` | `(x) => x * 2` | Arrow functions |
| `import module` | `import * as module` | Different import syntax |
| `self.property` | `this.property` | Similar concept |
| `__init__` | `constructor()` | Constructor method |
| `@decorator` | `@decorator` | TypeScript has decorators too |
| `None` | `null` or `undefined` | Two "empty" values |

### Go → TypeScript

| Go | TypeScript | Notes |
|-----|------------|-------|
| `func myFunc()` | `function myFunc()` | Similar |
| `type MyStruct struct` | `interface MyStruct` or `class` | Types work differently |
| `make([]string, 0)` | `const arr: string[] = []` | No make function |
| `map[string]int` | `Map<string, number>` | Similar concept |
| `go myFunc()` | `myFunc().then()` | No goroutines, use Promises |
| `chan int` | Not directly available | Use callback patterns |
| `defer` | Not available | Use try-finally |
| `err != nil` | `if (err)` | Different error handling |
| `:=` | `const` or `let` | Declaration syntax |
| `nil` | `null` or `undefined` | Two "empty" values |

## 🎯 TypeScript Essentials You Need

### 1. Variable Declaration

```typescript
// const - cannot reassign (like Java final)
const name = "John";

// let - can reassign (like regular variables)
let age = 30;
age = 31; // OK

// var - old style, avoid it
var oldStyle = "avoid";
```

### 2. Types

```typescript
// Basic types
const str: string = "hello";
const num: number = 42;
const bool: boolean = true;
const arr: string[] = ["a", "b"];
const obj: {name: string; age: number} = {name: "John", age: 30};

// Type inference (TypeScript figures it out)
const autoStr = "hello"; // TypeScript knows it's a string
```

### 3. Functions

```typescript
// Regular function
function add(a: number, b: number): number {
  return a + b;
}

// Arrow function (like lambda)
const multiply = (a: number, b: number): number => a * b;

// Optional parameters
function greet(name: string, greeting?: string): string {
  return `${greeting || "Hello"}, ${name}`;
}

// Default parameters
function welcome(name: string, greeting: string = "Hello"): string {
  return `${greeting}, ${name}`;
}
```

### 4. Async/Await (Critical for VS Code APIs)

```typescript
// Like Java CompletableFuture or Python asyncio
async function fetchData(): Promise<string> {
  const response = await someAsyncOperation();
  return response;
}

// Error handling
async function safeOperation() {
  try {
    const result = await riskyOperation();
    return result;
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
}
```

### 5. Classes

```typescript
// Very similar to Java
class Person {
  // Properties
  private name: string;
  public age: number;

  // Constructor
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  // Method
  public greet(): string {
    return `Hello, I'm ${this.name}`;
  }

  // Getter (like Python property)
  get displayName(): string {
    return this.name.toUpperCase();
  }
}

// Usage
const person = new Person("John", 30);
console.log(person.greet());
```

### 6. Interfaces

```typescript
// Define structure (like Java interface)
interface User {
  name: string;
  age: number;
  email?: string; // Optional property
}

// Implement
const user: User = {
  name: "John",
  age: 30
  // email is optional
};
```

### 7. Modules (Import/Export)

```typescript
// Export from file1.ts
export class MyClass {}
export function myFunction() {}
export const myConstant = 42;

// Import in file2.ts
import { MyClass, myFunction } from './file1';

// Default export/import
export default class MainClass {}
import MainClass from './file1';

// Import everything
import * as File1 from './file1';
```

## 🛠️ VS Code Extension Specific Concepts

### 1. The Extension Context

```typescript
export function activate(context: vscode.ExtensionContext) {
  // context contains:
  // - subscriptions: cleanup array
  // - extensionPath: path to your extension
  // - globalState: persistent storage
  
  // Add to subscriptions for auto cleanup
  context.subscriptions.push(myDisposable);
}
```

### 2. Registering Commands

```typescript
const command = vscode.commands.registerCommand(
  'myExtension.myCommand',
  () => {
    vscode.window.showInformationMessage('Command executed!');
  }
);

context.subscriptions.push(command);
```

### 3. Configuration (Settings)

```typescript
// Read settings
const config = vscode.workspace.getConfiguration('myExtension');
const enabled = config.get<boolean>('enabled', true);

// Update settings
config.update('enabled', false, vscode.ConfigurationTarget.Global);

// Listen for changes
vscode.workspace.onDidChangeConfiguration(e => {
  if (e.affectsConfiguration('myExtension')) {
    // Settings changed
  }
});
```

### 4. Chat Participant API

```typescript
// Create participant
const participant = vscode.chat.createChatParticipant(
  'myExtension.myParticipant',
  async (request, context, stream, token) => {
    // request.prompt - user's input
    // stream - for sending response
    // token - for cancellation
    
    stream.markdown('Processing your request...');
    
    // Do your work
    const result = await processRequest(request.prompt);
    
    stream.markdown(`Result: ${result}`);
  }
);
```

## 🎓 Learning Path

### Week 1: TypeScript Basics
- ✅ Variables (const, let)
- ✅ Functions (regular and arrow)
- ✅ Types and interfaces
- ✅ Async/await

### Week 2: VS Code Extension Basics
- ✅ Extension structure
- ✅ package.json configuration
- ✅ Activation events
- ✅ Commands

### Week 3: Chat Participant API
- ✅ Creating participants
- ✅ Handling requests
- ✅ Streaming responses
- ✅ Commands and options

### Week 4: Advanced Topics
- ✅ Testing
- ✅ Debugging
- ✅ Publishing
- ✅ Best practices

## 🏃‍♂️ Running Your Extension

### Step-by-Step Process

1. **Open terminal in project folder**:
   ```bash
   cd c:\workspace\idea--vscode
   ```

2. **Install dependencies** (like pip install or maven):
   ```bash
   npm install
   ```
   
   This downloads all packages listed in package.json (similar to requirements.txt or pom.xml)

3. **Compile TypeScript to JavaScript**:
   ```bash
   npm run compile
   ```
   
   This converts .ts files to .js files in the `out/` folder

4. **Open VS Code**:
   ```bash
   code .
   ```

5. **Press F5**:
   - Opens a new window called "Extension Development Host"
   - Your extension runs in this window
   - Original window is for editing code

6. **Test your extension**:
   - In the new window, press Ctrl+Alt+I (or Cmd+Alt+I on Mac)
   - Opens Chat view
   - Type `@secure` to use your participant

## 🐛 Debugging Tips

### Setting Breakpoints

```typescript
export function activate(context: vscode.ExtensionContext) {
  // Click in the margin here to set a breakpoint
  console.log('Extension activated'); // <-- Set breakpoint here
  
  const participant = vscode.chat.createChatParticipant(
    'chat-security-filter.secure-chat',
    async (request, context, stream, token) => {
      // Set breakpoint here to debug chat requests
      const userInput = request.prompt; // <-- And here
      console.log('User input:', userInput);
    }
  );
}
```

### Using Debug Console

Press Ctrl+Shift+Y (Cmd+Shift+Y on Mac) to open Debug Console:
- See console.log() output
- Execute code on-the-fly
- Inspect variables

### Common Pitfalls

1. **Forgetting to compile**: Run `npm run compile` after changes
2. **Not restarting Extension Host**: Press Ctrl+R in Extension Host window
3. **Wrong VS Code version**: Check `engines.vscode` in package.json

## 📝 Code Examples from Our Project

### Example 1: Security Filter Class (Java-like)

```typescript
export class SecurityFilter {
  private config: vscode.WorkspaceConfiguration;

  constructor() {
    this.config = vscode.workspace.getConfiguration('chatSecurityFilter');
  }

  public scanAndFilter(text: string): FilterResult {
    // Similar to Java methods
    const detections = this.detectIssues(text);
    return this.createResult(detections);
  }

  private detectIssues(text: string): DetectionResult[] {
    // Private helper method
    const results: DetectionResult[] = [];
    // ... detection logic
    return results;
  }
}
```

### Example 2: Pattern Matching (Python-like)

```typescript
// Like Python regex
const pattern = /AWS_ACCESS_KEY[=:]?\s*['"]?([A-Z0-9]{20})['"]?/gi;

let match;
while ((match = pattern.exec(text)) !== null) {
  console.log('Found:', match[1]);
  // Similar to re.finditer() in Python
}
```

### Example 3: Async Operations (Go-like channels → Promises)

```typescript
// Instead of Go channels, use Promises
async function processRequests() {
  // Sequential (like sync code)
  const result1 = await operation1();
  const result2 = await operation2();
  
  // Parallel (like goroutines)
  const [result3, result4] = await Promise.all([
    operation3(),
    operation4()
  ]);
}
```

## 🎯 Quick Command Reference

```bash
# Install dependencies
npm install

# Compile once
npm run compile

# Compile and watch for changes
npm run watch

# Run tests
npm test

# Package extension
npm run vscode:prepublish

# Clean build
rm -rf out node_modules
npm install
npm run compile
```

## 💡 Pro Tips

1. **Use npm run watch**: Automatically compiles when you save files
2. **Keep Extension Host open**: Faster testing with Ctrl+R to reload
3. **Use TypeScript "any" sparingly**: Defeats the purpose of type safety
4. **Read VS Code API docs**: https://code.visualstudio.com/api
5. **Check examples**: https://github.com/microsoft/vscode-extension-samples

## 🚀 Next Steps

1. Make a change in `src/extension.ts`
2. Run `npm run compile`
3. Press Ctrl+R in Extension Host window
4. Test your change
5. Repeat!

## 📚 Additional Resources

- [TypeScript in 5 minutes](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html)
- [VS Code Extension Samples](https://github.com/microsoft/vscode-extension-samples)
- [Chat Extension Sample](https://github.com/microsoft/vscode-extension-samples/tree/main/chat-sample)
- [VS Code API Reference](https://code.visualstudio.com/api/references/vscode-api)

---

**Remember**: TypeScript is just JavaScript with types. It compiles to regular JavaScript that runs in Node.js (similar to how Java compiles to bytecode or Python interprets .py files).
