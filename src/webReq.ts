import axios from "axios";
import type { AxiosResponse } from "axios";

interface Todo {
    id: number;
    title: string;
    completed: boolean;
}

//Basic code
// axios.get<Todo>("https://example.com")
// .then ((response) => {
//     console.log(response.data);

// })
// .catch ((error) => {
//     console.error(error);
// });

const fetchdata = async () => {
    try {
        const response: AxiosResponse<Todo> = await axios.get("https://jsonplaceholder.typicode.com/todos/1");
        console.log(response.data);
    } catch (error:any) {
        if(axios.isAxiosError(error)) {
            console.error("Axios error:", error.message);
            if (error.response) {
                console.error("Response data:", error.response.data);
                console.error("Response status:", error.response.status);
            }
        } 
    }
}
