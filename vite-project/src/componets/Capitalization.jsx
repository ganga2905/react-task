// import React, { useState } from 'react'

// const Capitalization = () => {

//     const[input,setInput]=useState('')

//     const[msg,setMsg]=useState('')

//     const handleSubmit=(e)=>{
//         e.preventDefault();
//         if(input.trim()=='')return;

//         setMsg(input.toUpperCase())
//         setInput('')


//     }
//   return (
//     <div>
//         <form onSubmit={handleSubmit}>
//             <input type="text"
//              placeholder='Enter Name'
//              onChange={(e)=>setInput(e.target.value)}/>
//              <button type='submit'>submit</button>

//         </form>
//         {
//             msg&&<p>{msg}</p>
//         }
//     </div>
//   )
// }

// export default Capitalization


import React, { useState } from 'react';

const Capitalization = () => {

  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    const capitalized =
      input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();

    setResult({
      original: input,
      capitalized: capitalized,
      length: input.length
    });

    setInput('');
  };

  return (
    <div>
      <h2>Name Capitalization Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      {result && (
        <div>
          <p>Original: {result.original}</p>
          <p>Capitalized: {result.capitalized}</p>
          <p>Length: {result.length}</p>
        </div>
      )}
    </div>
  );
};

export default Capitalization;
