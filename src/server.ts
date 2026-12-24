export function greet(name: string): string {
    const message: string = "Hello, " + name; // Place breakpoint here for debugging
    console.log(message);
    return message;
}

export function add(a: number, b: number): number {
    const result: number = a + b; // Place breakpoint here for debugging
    return result;
}

// Run the function when executed directly
if (require.main === module) {
    greet("World");
    add(5, 3);
}
