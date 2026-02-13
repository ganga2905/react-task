import { useState } from "react"

const ProductForm=()=>{
    const[data,setData]=useState({
        product:"",
        category:"",
        price:"",
        date:""
    })
    const handleChange=(e)=>{
        const{name,value}=e.target
       setData({...data,[name]:value})
    }
 const[display,setDisplay]=useState('')

    const handleSubmit=(e)=>{
        e.preventDefault();
         
        if(data.price<=0){
            alert("plesse enter price ")
            return
        }
        if(data.product==''){
            alert(' please enter product name')
            return
        }
        
        setDisplay(`product${data.product} in ${data.category} registered successfully!`)
  setData({
      product:"",
        category:"",
        price:"",
        date:""
  })
    }
    return(
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text"
                 name='product'
                  placeholder="ProductName" 
                  value={data.product}
                  onChange={handleChange} />
                  <br/>
                     <input type="text"
                 name='category'
                  placeholder="category" 
                  value={data.category}
                  onChange={handleChange} />
                   <br/>

                     <input type="number"
                 name='price'
                  placeholder="Enter price" 
                  value={data.price}
                  onChange={handleChange} />
                   <br/>

                     <input type="date"
                 name='date'
                  placeholder="Enter date" 
                  value={data.date}
                  onChange={handleChange} />
                   <br/>
                   <button type="submit">Register</button>
            </form>
            {
                display&& <p>{display}</p>
            }

        </div>
    )
}
export default ProductForm

// 2. Product Registration Form 
// Scenario: Users need to register a new product on your e-commerce site. 
// ● Form fields: Product Name, Category, Price, Launch Date. 
// ● On submit, display: Product [Name] in [Category] registered 
// successfully! 
// ● Validate that price > 0 and name is not empty. 