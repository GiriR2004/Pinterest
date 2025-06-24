import React from 'react';

const PinterestLogo = 'https://pngimg.com/uploads/pinterest/pinterest_PNG63.png'; 
const HomeIcon = 'https://icon-library.com/images/transparent-house-icon/transparent-house-icon-5.jpg';
const SearchIcon = 'https://cdn-icons-png.flaticon.com/512/60/60826.png' ;
const CreateIcon = 'https://cdn0.iconfinder.com/data/icons/instagram-ui-1/24/Instagram-UI_post-512.png'; 
const NotificationsIcon = 'https://p7.hiclipart.com/preview/659/372/36/computer-icons-online-chat-symbol-conversation-web-chat-speaking.jpg'; 
const MessagesIcon = 'https://icon-library.com/images/notification-bell-icon/notification-bell-icon-1.jpg';
const SettingsIcon = 'https://cdn4.iconfinder.com/data/icons/forgen-phone-settings/48/setting-512.png'; 


const SidebarIcon = ({ icon, text, active, onClick }) => (
  <div
    className={`flex items-center justify-center p-3 cursor-pointer rounded-full transition-colors duration-200
      ${active ? 'bg-gray-200' : 'hover:bg-gray-200'}`} 
    title={text}
    onClick={onClick}
  >
    <img
      src={icon}
      alt={text}
      className={`w-6 h-6`} 
    />
  </div>
);


const Navbar = ({ currentPage, onNavigate }) => {
  return (
    <>
    
      <div className="md:hidden fixed bottom-0 left-0 right-0 w-full bg-white shadow-lg py-2 z-20 font-['Inter']">
        <div className="flex flex-row justify-around items-center h-full">
          {/* Main navigation icons for mobile */}
          <SidebarIcon
            icon={HomeIcon}
            text="Home"
            active={currentPage === 'home'}
            onClick={() => onNavigate('home')}
          />
          <SidebarIcon
            icon={SearchIcon}
            text="Search"
            active={currentPage === 'search'}
            onClick={() => onNavigate('search')}
          />
          <SidebarIcon
            icon={CreateIcon}
            text="Create"
            active={currentPage === 'create'}
            onClick={() => onNavigate('create')}
          />
          <SidebarIcon
            icon={NotificationsIcon}
            text="Notifications"
            active={currentPage === 'notifications'}
            onClick={() => onNavigate('notifications')}
          />
          <SidebarIcon
            icon={MessagesIcon}
            text="Messages"
            active={currentPage === 'messages'}
            onClick={() => onNavigate('messages')}
          />
          <SidebarIcon
            icon={SettingsIcon}
            text="Settings"
            active={currentPage === 'settings'}
            onClick={() => onNavigate('settings')}
          />
        </div>
      </div>

      <div className="hidden md:flex flex-col items-center w-16 bg-white shadow-lg fixed h-full py-6 space-y-4 z-20 font-['Inter']">
      
        <div className="p-2 mb-4"> 
          <img src={PinterestLogo} alt="Pinterest Logo" className="w-8 h-8 rounded-full" />
        </div>

      
        <div className="flex flex-col space-y-4 w-full">
          <SidebarIcon
            icon={HomeIcon}
            text="Home"
            active={currentPage === 'home'}
            onClick={() => onNavigate('home')}
          />
          <SidebarIcon
            icon={SearchIcon}
            text="Search"
            active={currentPage === 'search'}
            onClick={() => onNavigate('search')}
          />
          <SidebarIcon
            icon={CreateIcon}
            text="Create"
            active={currentPage === 'create'}
            onClick={() => onNavigate('create')}
          />
          <SidebarIcon
            icon={NotificationsIcon}
            text="Notifications"
            active={currentPage === 'notifications'}
            onClick={() => onNavigate('notifications')}
          />
          <SidebarIcon
            icon={MessagesIcon}
            text="Messages"
            active={currentPage === 'messages'}
            onClick={() => onNavigate('messages')}
          />
        </div>

        <div className="flex flex-col space-y-4 mt-auto w-full">
          <SidebarIcon
            icon={SettingsIcon}
            text="Settings"
            active={currentPage === 'settings'}
            onClick={() => onNavigate('settings')}
          />
        </div>
      </div>
    </>
  );
};

export default Navbar;
