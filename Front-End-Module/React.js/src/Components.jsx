//class compoments 
//They are not suppose to be used much after the HOOKS entry...

//Functional components
//These are the standard approach in modern react...

//functional Components
function Components() {
  let name = "Chandana";
  let age = 21;
  
  return (
    <>
      <h1>Hello React! </h1>
      <p>Welcome to my first react Application</p>

      <p>My name is: {name}</p>
      <p>My age is: {age}</p>
      <p>My age next year: {age+1}</p>
      
    </>
  )
}

export default Components
