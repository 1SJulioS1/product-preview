import imageSm from "./assets/image-product-mobile.jpg";
import imageDesk from "./assets/image-product-desktop.jpg";
import cart from "./assets/icon-cart.svg";
function App() {
  return (
    <>
      <main className="flex items-center justify-center w-auto min-h-screen bg-[hsl(30_38%_92%)] text-[14px] font-montserrat text-[hsl(228_12%_48%)] ">
        <article className="flex flex-col gap-6 m-4 overflow-hidden bg-white rounded-xl desk:flex-row desk:max-w-[42%]  desk:gap-1 desk:m-0">
          <picture>
            <source srcset={imageDesk} media="(width >= 1440px)" />
            <img
              src={imageSm}
              alt="MDN"
              className="object-cover w-full h-auto"
            />
          </picture>
          <div className="flex flex-col gap-5 mx-8 mb-6 desk:max-w-[40%] desk:my-auto">
            <p className="text-[10px] tracking-[5px] uppercase">Perfume</p>
            <h1 className="text-[2rem] font-bold font-fraunces leading-8 text-[hsl(212_21%_14%)]">
              Gabrielle Essence Eau De Parfum
            </h1>
            <p>
              A floral, solar and voluptuous interpretation composed by Olivier
              Polge, Perfumer-Creator for the House of CHANEL.
            </p>{" "}
            <div className="flex items-center gap-5 ">
              <p className="text-[2rem] font-fraunces font-bold text-[hsl(158_36%_37%)]">
                $149.99
              </p>
              <p className="line-through text-[0.8rem]">$169.99</p>
            </div>
            <button className=" flex w-full h-12 text-white bg-[hsl(158_36%_37%)] rounded-xl justify-center items-center gap-2">
              <img src={cart} alt="A cart icon" className="size-4" />
              Add to Cart
            </button>
          </div>
        </article>
      </main>
    </>
  );
}

export default App;
