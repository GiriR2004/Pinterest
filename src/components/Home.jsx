// HomePage.jsx
import React from 'react';

// Dummy data for the pins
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
  { id: 12, src:  'https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg?cs=srgb&dl=automobile-automotive-car-358070.jpg&fm=jpg', alt: 'Cars' },
  { id: 13, src: 'https://tse4.mm.bing.net/th?id=OIP.D9iNrk6zJ5BgCw_wUZxepgHaEO&pid=Api&P=0&h=220', alt: 'Abstract' },
  { id: 14, src: 'https://tse2.mm.bing.net/th?id=OIP.ceX4ao7S-DlkKW8laTsjlgHaE8&pid=Api&P=0&h=220', alt: 'Water' },
  { id: 15, src: 'https://static.vecteezy.com/system/resources/previews/024/448/956/non_2x/space-wallpaper-banner-background-stunning-view-of-a-cosmic-galaxy-with-planets-and-space-objects-elements-of-this-image-furnished-by-nasa-generate-ai-free-photo.jpg', alt: 'Space' },
  { id: 16, src: 'https://static1.makeuseofimages.com/wordpress/wp-content/uploads/2014/09/tech-change-world.jpg', alt: 'Technology' },
  { id: 18, src: 'https://wallpapercave.com/wp/wp2819443.jpg', alt: 'Inspiration' },
];

// HomePage Component
const Home = () => {
  return (
    <div className="flex-1 overflow-y-auto pb-8 md:ml-16">
      {/* Top Navigation / Search Bar */}
      <div className="fixed top-0 left-0 right-0 z-10 bg-white flex items-center justify-between p-4 shadow-md md:pl-20">
        {/* Pinterest Logo (for mobile) */}
        <div className="md:hidden">
          <svg
            className="w-8 h-8 text-red-600"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm2.083 17.51c-.046.22-.192.484-.526.484-.334 0-.466-.285-.466-.653 0-.173.042-.397.098-.553.111-.318-.035-.119-.07-.215-.22-.6-.339-1.285-.339-2.072 0-.324.08-.62.247-.723-.102-.023-.2-.047-.294-.047-.306 0-.64.127-.887.352-.39.356-.566.903-.566 1.492 0 .548.232 1.045.602 1.348-.12.217-.373.535-.55.772-.11.16-.16.27-.17.38-.03.22-.04.38-.04.48 0 .42.106.69.25.69.176 0 .28-.2.37-.36.08-.14.15-.31.25-.5l.08-.13.34-.63c.25-.46.54-.8.74-1 .31-.31.48-.68.48-1.07 0-.39-.18-.75-.5-1.02-.3-.25-.6-.35-.9-.35-.5 0-.8.3-.9.6-.1.3-.08.6.03.9l.06.2.2.3.2.3.3.4.4.4.5.3.6.2.7.1.8.05.8.05c.8-.02 1.4-.4 1.4-1.3 0-.6-.3-1.1-.7-1.3-.2-.09-.3-.14-.3-.22 0-.2.3-.3.4-.3.12 0 .34.05.5.09.2.06.3.08.3.1 0 .04-.03.1-.06.2-.14.5-.4 1.2-.6 1.7-.17.4-.2.5-.2.6 0 .1.03.2.1.2.1.03.3-.1.4-.3.1-.2.2-.4.2-.6l-.03-.1-.08-.2zm-.8-3.92c-.1-.1-.1-.2-.1-.25 0-.1.05-.2.15-.2.1 0 .2.05.2.15 0 .1-.05.15-.15.2-.1.05-.2.05-.2.1zm-1.88-1.5c.03-.04.05-.1.05-.16 0-.06-.02-.12-.05-.16-.04-.04-.09-.06-.14-.06-.05 0-.1.02-.14.06-.03.04-.05.1-.05-.16 0-.06.02-.12.05-.16.04-.04.09-.06.14-.06.05 0 .1.02.14.06z" />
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

      {/* Main Content Area - Pin Grid */}
      <div className="pt-24 px-4 sm:px-6 md:px-8 lg:px-10"> {/* Adjusted padding-top for fixed header */}
        <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 gap-4">
          {dummyPins.map((pin) => (
            <div key={pin.id} className="mb-4 break-inside-avoid-column">
              <div className="relative rounded-lg overflow-hidden shadow-md group hover:shadow-lg transition-shadow duration-300">
                <img
                  src={pin.src}
                  alt={pin.alt}
                  className="w-full h-auto object-cover rounded-lg transform group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://placehold.co/300x${Math.floor(Math.random() * 300) + 300}/D3D3D3/000000?text=Image+Error`;
                  }}
                />
                {/* Overlay buttons on hover */}
                <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-between p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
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

export default Home;
