import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { assets } from "@/assets/assets";
import Footer from "@/components/Footer";
import Loading from "@/components/Loading";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import { useAppContext } from "@/context/AppContext";

const ProductDetails = () => {
  const { id } = useParams();
  const { products, router, addToCart, currency } = useAppContext();

  const [mainImage, setMainImage] = useState(null);
  const [productData, setProductData] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const fetchProductData = () => {
    const product = products.find((product) => product._id === id);
    if (product) {
      setProductData(product);
      setMainImage(product.image && product.image[0] ? product.image[0] : null);
      setQuantity(1); 
    }
  };

  useEffect(() => {
    fetchProductData();
  }, [id, products]);

  
  const relatedProducts = productData
    ? products
        .filter((p) => p.category === productData.category && p._id !== productData._id)
        .slice(0, 5)
    : [];

  const fallbackRelatedProducts = relatedProducts.length > 0 
    ? relatedProducts 
    : products.filter((p) => p._id !== id).slice(0, 5);

  return productData ? (
    <>
      <Navbar />
      <div className="px-6 md:px-16 lg:px-32 pt-14 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          
          <div className="px-5 lg:px-16 xl:px-20">
            <div className="rounded-lg overflow-hidden bg-gray-500/10 mb-4 flex items-center justify-center p-4 min-h-[300px]">
              <img
                src={mainImage || (productData.image && productData.image[0])}
                alt={productData.name}
                className="w-full max-h-[400px] object-contain mix-blend-multiply"
              />
            </div>

            <div className="grid grid-cols-4 gap-4">
              {productData.image?.map((image, index) => (
                <div
                  key={index}
                  onClick={() => setMainImage(image)}
                  className={`cursor-pointer rounded-lg overflow-hidden bg-gray-500/10 p-1.5 border-2 transition ${
                    (mainImage || productData.image[0]) === image ? "border-blue-500" : "border-transparent"
                  }`}
                >
                  <img
                    src={image}
                    alt="gallery thumbnail"
                    className="w-full h-auto object-cover mix-blend-multiply"
                  />
                </div>
              ))}
            </div>
          </div>

          
          <div className="flex flex-col">
            <h1 className="text-3xl font-medium text-gray-800/90 mb-4">
              {productData.name}
            </h1>
            
            
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                <img className="h-4 w-4" src={assets.star_icon} alt="star_icon" />
                <img className="h-4 w-4" src={assets.star_icon} alt="star_icon" />
                <img className="h-4 w-4" src={assets.star_icon} alt="star_icon" />
                <img className="h-4 w-4" src={assets.star_icon} alt="star_icon" />
                <img className="h-4 w-4" src={assets.star_dull_icon} alt="star_dull_icon" />
              </div>
              <p className="text-sm text-gray-500 font-medium">(4.5 Rating)</p>
            </div>

            <p className="text-gray-600 mt-4 leading-relaxed">{productData.description}</p>
            
            <p className="text-3xl font-medium mt-6 text-gray-900">
              {currency}
              {productData.offerPrice}
              <span className="text-base font-normal text-gray-400 line-through ml-2">
                {currency}
                {productData.price}
              </span>
            </p>

            <hr className="bg-gray-200 my-6" />

            
            <div className="overflow-x-auto">
              <table className="table-auto border-collapse w-full max-w-72 text-sm">
                <tbody>
                  <tr>
                    <td className="text-gray-600 font-medium py-1">Brand</td>
                    <td className="text-gray-800/50 py-1">Generic</td>
                  </tr>
                  <tr>
                    <td className="text-gray-600 font-medium py-1">Color</td>
                    <td className="text-gray-800/50 py-1">Multi</td>
                  </tr>
                  <tr>
                    <td className="text-gray-600 font-medium py-1">Category</td>
                    <td className="text-gray-800/50 py-1">{productData.category}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            
            <div className="mt-6 border-t border-gray-100 pt-5">
              <h3 className="text-base font-semibold text-gray-800 mb-2">Key Features</h3>
              <ul className="list-disc pl-5 space-y-1 text-sm text-gray-500">
                <li>Active noise cancellation and acoustic isolation</li>
                <li>Designed ergonomically for premium day-long comfort</li>
                <li>Fast wireless connection and extended battery lifespan</li>
                <li>Universal platform compatibility and local product warranty</li>
              </ul>
            </div>

            
            <div className="flex items-center gap-4 mt-6">
              <span className="text-sm font-semibold text-gray-600">Qty:</span>
              <div className="flex items-center border border-gray-300 rounded bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="px-3 py-1 text-gray-600 hover:bg-gray-100 transition font-medium focus:outline-none"
                >
                  -
                </button>
                <span className="px-4 py-1 text-gray-800 font-medium select-none">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="px-3 py-1 text-gray-600 hover:bg-gray-100 transition font-medium focus:outline-none"
                >
                  +
                </button>
              </div>
            </div>

            
            <div className="flex items-center mt-8 gap-4">
              <button
                onClick={() => addToCart(productData._id, quantity)}
                className="w-full py-3.5 bg-gray-100 text-gray-800 hover:bg-gray-200 transition font-medium rounded"
              >
                Add to Cart
              </button>
              <button
                onClick={() => {
                  addToCart(productData._id, quantity);
                  router.push("/cart");
                }}
                className="w-full py-3.5 bg-blue-600 text-white hover:bg-blue-700 transition font-medium rounded"
              >
                Buy now
              </button>
            </div>
          </div>
        </div>

        
        <div className="flex flex-col items-center">
          <div className="flex flex-col items-center mb-4 mt-16">
            <p className="text-3xl font-medium text-gray-800">
              Related <span className="font-semibold text-blue-600">Products</span>
            </p>
            <div className="w-28 h-0.5 bg-blue-600 mt-2 rounded"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-6 pb-14 w-full">
            {fallbackRelatedProducts.map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
          </div>
          <button 
            onClick={() => router.push("/all-products")}
            className="px-8 py-2 mb-16 border border-gray-300 rounded text-gray-500 hover:bg-slate-50 transition"
          >
            See more
          </button>
        </div>
      </div>
      <Footer />
    </>
  ) : (
    <Loading />
  );
};

export default ProductDetails;
