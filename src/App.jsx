// import { Toaster } from "react-hot-toast";
// import useUsers from "./hooks/useUsers";

// export default function App() {
//     // const {users,isLoading} = useUsers();
//   const users = useUsers();
    
//   const isLoading = users.length === 0; 

//   return (
//     <div style={{ padding: 40 }}>
//       <Toaster position="top-right" />

//       <h1>Axios Instance Demo</h1>
//       <h3>User List:</h3>
        
//       {isLoading ? (
//         <p>Loading...</p>
//       ) : (
//         <ul>
//           {users.map((user) => (
//             <li key={user._id || user.id}>{user.name}</li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }


import { Toaster } from "react-hot-toast";
import useUsers from "./hooks/useUsers";

function UserSkeleton() {
  return (
    <ul>
      {[1, 2, 3, 4, 5].map((i) => (
        <li key={i} className="skeleton-item"></li>
      ))}
    </ul>
  );
}

export default function App() {
  const users = useUsers();
  const isLoading = users.length === 0;

  return (
    <div style={{ padding: 40 }}>
      <Toaster position="top-right" />

      <h1>Axios Instance Demo</h1>
      <h3>User List:</h3>

      {isLoading ? (
        <UserSkeleton />
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user._id || user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}