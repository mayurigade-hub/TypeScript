interface Todo {
    id: number;
    title: string;
    completed: boolean;
}

const fetchdata = async () => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: Todo = await response.json();
        console.log(data);
    }
    catch (error:any) {
        console.error("Fetch error:", error.message);
    }
}