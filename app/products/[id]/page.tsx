//params: {id}
type ProductDetail = {
    params:{
        id:string;
    }
}


const PageDetail = async ({params}: ProductDetail) => {
    //params: {id}
    const resAPI = await fetch("http://localhost:3000/api/products")
    const data = await resAPI.json();
    // console.log(data)
    const { id } = await params;
    // console.log(id)
    const product = data.data.find(
        (item: any) => item.id === Number(id)
    );

  return (
    <main className="p-8">
        <h1 className="text-3xl font-bold">Detail of Product</h1>
        <p className="mt-4">Product ID: {id}</p>
        <p className="mt-4">Product: {product?.product}</p>
        <p className="mt-4">Price: {product?.price}</p>
    </main>
  )
}
export default PageDetail