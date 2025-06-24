// HomePage.jsx
import React, { useState, useEffect, useRef } from 'react';


const dummyPins = [
  { id: 1, src: 'https://wallpaperaccess.com/full/2749420.jpg', alt: 'Nature View' },
  { id: 2, src: 'https://tse3.mm.bing.net/th?id=OIP._aNnjHORfDN_BUWudtXXZwHaGN&pid=Api&P=0&h=220', alt: 'Abstract Art' },
  { id: 3, src: 'https://images.pexels.com/photos/3346227/pexels-photo-3346227.jpeg?cs=srgb&dl=cityscape-3346227.jpg&fm=jpg', alt: 'Cityscape' },
  { id: 4, src: 'https://img.freepik.com/premium-photo/burger-food-photography_398492-6506.jpg?w=2000', alt: 'Food Photography' },
  { id: 5, src: 'https://tse3.mm.bing.net/th?id=OIP.KyuYNSYvT9c6TLoLSrnRngHaE7&pid=Api&P=0&h=220', alt: 'Travel Pic' },
  { id: 6, src: 'https://tse4.mm.bing.net/th?id=OIP.MvjoozldzHrQyrt1oKhJxAHaE8&pid=Api&P=0&h=220', alt: 'Fashion' },
  { id: 7, src: 'https://wallpapercave.com/wp/wp3819483.jpg', alt: 'Mountain View' },
  { id: 8, src: 'https://tse2.mm.bing.net/th?id=OIP.tw_Ka6E2FhKGYxZ0yA5ggQHaFj&pid=Api&P=0&h=220', alt: 'Animals' },
  { id: 9, src: 'https://tse1.mm.bing.net/th?id=OIP.U4TLSjcnScG3Fkd1pHSnyQHaE8&pid=Api&P=0&h=220', alt: 'Architecture' },
  { id: 10, src: 'https://quotefancy.com/media/wallpaper/3840x2160/6361186-George-Bernard-Shaw-Quote-Life-isn-t-about-finding-yourself-Life.jpg', alt: 'Quotes' },
  { id: 11, src: 'https://i.etsystatic.com/58439176/c/1001/1001/0/122/il/3375a3/6927410490/il_800x800.6927410490_1gm6.jpg', alt: 'Vintage' },
  { id: 12, src:   'https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg?cs=srgb&dl=automobile-automotive-car-358070.jpg&fm=jpg', alt: 'Cars' },
  { id: 13, src: 'https://tse4.mm.bing.net/th?id=OIP.D9iNrk6zJ5BgCw_wUZxepgHaEO&pid=Api&P=0&h=220', alt: 'Abstract' },
  { id: 14, src: 'https://tse2.mm.bing.net/th?id=OIP.ceX4ao7S-DlkKW8laTsjlgHaE8&pid=Api&P=0&h=220', alt: 'Water' },
  { id: 15, src: 'https://static.vecteezy.com/system/resources/previews/024/448/956/non_2x/space-wallpaper-banner-background-stunning-view-of-a-cosmic-galaxy-with-planets-and-space-objects-elements-of-this-image-furnished-by-nasa-generate-ai-free-photo.jpg', alt: 'Space' },
  { id: 16, src: 'https://static1.makeuseofimages.com/wordpress/wp-content/uploads/2014/09/tech-change-world.jpg', alt: 'Technology' },
  { id: 18, src: 'https://wallpapercave.com/wp/wp2819443.jpg', alt: 'Inspiration' },
];

// HomePage Component
const App = () => {
  
  const [activePinId, setActivePinId] = useState(null);
  const pinRefs = useRef({}); 


  useEffect(() => {
    const handleClickOutside = (event) => {
     
      if (activePinId !== null) {
        const activePinElement = pinRefs.current[activePinId];
        if (activePinElement && !activePinElement.contains(event.target)) {
          setActivePinId(null); 
        }
      }
    };

 
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

   
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [activePinId]); 

  const handlePinClick = (id, event) => {
    
    event.stopPropagation();
    setActivePinId(activePinId === id ? null : id);
  };

  return (
    <div className="flex-1 overflow-y-auto pb-8 md:ml-16 font-sans">

      <div className="fixed top-0 left-0 right-0 z-10 bg-white flex items-center justify-between p-4 shadow-md md:pl-20">
       
        <div className="md:hidden">
          <svg
            className="w-8 h-8 text-red-600"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
          
          </svg>
        </div>
        <div className="flex-1 max-w-2xl mx-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-100 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all duration-200"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
        
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center font-bold cursor-pointer hover:bg-gray-400">
            G
          </div>
        </div>
      </div>

      <div className="pt-24 px-4 sm:px-6 md:px-8 lg:px-10"> 
        <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 gap-4">
          {dummyPins.map((pin) => (
            <div 
              key={pin.id} 
              ref={el => pinRefs.current[pin.id] = el} 
              className="mb-4 break-inside-avoid-column relative" 
              onClick={(e) => handlePinClick(pin.id, e)} 
            >
              <div className="rounded-lg overflow-hidden shadow-md group hover:shadow-lg transition-shadow duration-300">
                <img
                  src={pin.src}
                  alt={pin.alt}
                  className="w-full h-auto object-cover rounded-lg transform group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://placehold.co/300x${Math.floor(Math.random() * 300) + 300}/D3D3D3/000000?text=Image+Error`;
                  }}
                />
                
                <div 
                  className={`absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-between p-3 transition-opacity duration-300 
                    ${activePinId === pin.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                >
                  <div className="flex justify-end">
                    <button className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold hover:bg-red-700">
                      Save
                    </button>
                  </div>
                  <div className="flex justify-between items-center">
                    <button className="bg-white text-gray-800 px-3 py-1 rounded-full text-sm font-semibold hover:bg-gray-200">
                      Link
                    </button>
                    <button className="bg-white text-gray-800 px-3 py-1 rounded-full text-sm font-semibold hover:bg-gray-200">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    </button>
                    <button className="bg-white text-gray-800 px-3 py-1 rounded-full text-sm font-semibold hover:bg-gray-200">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
