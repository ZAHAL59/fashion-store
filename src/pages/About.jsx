import React from "react";

const About = () => {
  return (
    <div
  className="pt-24 min-h-screen text-gray-100 px-10 md:px-20 relative"
  style={{
    backgroundImage: "url('https://images.unsplash.com/photo-1578632292335-df3abbb0d586?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZmFzaGlvbiUyMG1vZGVsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
  <div className="absolute inset-0 bg-black/60"></div> {/* dark overlay */}
  
  <div className="relative z-10 text-center max-w-3xl mx-auto space-y-4">
    <h1 className="text-4xl font-bold mb-6">About FashionHub</h1>
    <p className="text-lg">
      FashionHub is your go-to destination for premium fashion collections. 
      Our mission is to bring timeless, trendy, and sustainable clothing to fashion lovers worldwide. 
      We focus on quality fabrics, modern designs, and an effortless shopping experience.
    </p>
    <p className="text-lg">
      From chic streetwear to elegant formal wear, we carefully curate each collection to reflect 
      individuality and style. Join us in redefining fashion with confidence and flair.
    </p>
  </div>
</div>

  );
};

export default About;
