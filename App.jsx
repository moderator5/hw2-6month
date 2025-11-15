import { useQuery } from "@tanstack/react-query";
import axios from "axios";

function App() {
  const { isPending, error, data } = useQuery({
    queryKey: ["postData"],
    queryFn: async () => {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/posts"
      );
      return response.data;
    },
  });

  if(isPending){
    return <div>Загрузка.....</div>
  };

  console.error(error);


  return <>
    <ul>
      {data.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  </>;
}

export default App;
