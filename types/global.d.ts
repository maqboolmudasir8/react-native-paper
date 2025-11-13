export { };

declare global {
    var updateTodo: ((id: string, title: string) => void) | undefined;
}
