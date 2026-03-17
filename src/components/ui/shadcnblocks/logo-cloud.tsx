type BrandList = {
  image: string;
  name: string;
};

const LogoCloudDemo = () => {
  const brandList: BrandList[] = [
    { image: "/sponlogo/sponlogo.png", name: "Brand 1" },
    { image: "/sponlogo/sponlogo2.png", name: "Brand 2" },
  ];

  return (
    <div className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10 lg:gap-16">
          {brandList.map((brand, index) => (
            <img
              key={index}
              src={brand.image}
              alt={brand.name}
              className="h-8 sm:h-10 md:h-12 lg:h-14 w-auto object-contain"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LogoCloudDemo;
