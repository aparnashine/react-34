import UserProfile from "./UserProfile";


function App() {
 
   return (
 
    < >
    
<h1 className='heading'>Style with module</h1>
{/* <h1 className={style.heading}>Style with module</h1> */}
<div style={{display:"flex",flexWrap:"wrap"}}>
 <UserProfile />
<UserProfile />
<UserProfile />
<UserProfile />
<UserProfile />
</div>
</>


  
   
  );
}

export default App;
