const User =()=>
{
  
    const [product,setProduct] = useState([])
    const [loading,setLoading] = useState(false)
    useEffect(()=>
  {
    const fetchData =async ()=>{
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProduct(data);
      setLoading(false);
    };
    fetchData();
},[]);
if(loading)
{
  return(<h1 style={{color:"pink",marginTop:"120px",fontSize:"100px"}}>
  Loading.....</h1>
)}
};
return(
  <div className="product-card">
    {
      product.map((item)=>{
        return (

        )
      })
    }
  </div>
)