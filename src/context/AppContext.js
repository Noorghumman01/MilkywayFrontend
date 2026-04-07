import React, { useState } from "react";

const AppContext = React.createContext();

export const AppProvider = ({ children }) => {
  const [selectedDistributor, setSelectedDistributor] = useState();
  const [loggedInAdmin, setLoggedInAdmin] = useState({});
  const [loggedInDistributor, setLoggedInDistributor] = useState({});
  // const [baseUrl, setBaseUrl] = useState("https://fakestoreapi.com");
  const [baseUrl, setBaseUrl] = useState("http://127.0.0.1:8000/api");
  // const [sliderImages, setSliderImages] = useState([
  //   {
  //     id: 1,
  //     src: "https://www.rollingstone.com/wp-content/uploads/2023/09/lucid-air-sapphire-1.jpg?w=800",
  //     alt: "Sunset view",
  //   },
  //   {
  //     id: 2,
  //     src: "https://www.topgear.com/sites/default/files/2023/12/15%20Lotus%20Emeya.jpg",
  //     alt: "Forest path",
  //   },
  //   {
  //     id: 3,
  //     src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfkCqjgJhqUnDIKORXXT6s8dLRh9ApXWxvcw&s",
  //     alt: "City skyline",
  //   },
  // ]);

  const storeSelectedDistributor = (sc) => {
    setSelectedDistributor(sc);
  };

  const storeLoggedInAdmin = (admin) => {
    setLoggedInAdmin(admin);
  };

  const storeLoggedInDistributor = (distributor) => {
    setLoggedInDistributor(distributor);
  };

  // const storeSliderImages = (img) => {
  //   setSliderImages(img);
  // };

  return (
    <AppContext.Provider
      value={{
        selectedDistributor,
        storeSelectedDistributor,
        storeLoggedInAdmin,
        loggedInAdmin,
        storeLoggedInDistributor,
        loggedInDistributor,
        // sliderImages,
        // storeSliderImages,
        baseUrl,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};


export default AppContext;
