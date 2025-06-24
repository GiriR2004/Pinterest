import React from 'react';

// Using placeholder URLs for images as local asset imports caused compilation errors in this environment.
// Please replace these with your actual local image paths (e.g., import PinterestLogo from '../assets/pinterest.png';)
// when using this code in your local development environment.
const PinterestLogo = 'https://pngimg.com/uploads/pinterest/pinterest_PNG63.png'; // Pinterest red placeholder
const HomeIcon = 'https://icon-library.com/images/transparent-house-icon/transparent-house-icon-5.jpg'; // Home icon placeholder
const SearchIcon = 'https://cdn-icons-png.flaticon.com/512/60/60826.png' // Search icon placeholder
const CreateIcon = 'https://cdn0.iconfinder.com/data/icons/instagram-ui-1/24/Instagram-UI_post-512.png'; // Create icon placeholder
const NotificationsIcon = 'https://p7.hiclipart.com/preview/659/372/36/computer-icons-online-chat-symbol-conversation-web-chat-speaking.jpg'; // Notifications icon placeholder
const MessagesIcon = 'https://icon-library.com/images/notification-bell-icon/notification-bell-icon-1.jpg'; // Messages icon placeholder
const SettingsIcon = 'https://cdn4.iconfinder.com/data/icons/forgen-phone-settings/48/setting-512.png'; // Settings icon placeholder


/**
 * SidebarIcon component: Renders a clickable icon for the navigation bar.
 * @param {object} props - The component props.
 * @param {string} props.icon - The URL or path to the icon image.
 * @param {string} props.text - The text description for the icon (used for title attribute).
 * @param {boolean} props.active - A boolean indicating if the icon is currently active.
 * @param {function} props.onClick - The function to call when the icon is clicked.
 */
const SidebarIcon = ({ icon, text, active, onClick }) => (
  <div
    className={`flex items-center justify-center p-3 cursor-pointer rounded-full transition-colors duration-200
      ${active ? 'bg-gray-200' : 'hover:bg-gray-200'}`} /* Changed active background to light gray */
    title={text}
    onClick={onClick}
  >
    <img
      src={icon}
      alt={text}
      className={`w-6 h-6`} /* Removed filter for active state to keep icon natural color */
    />
  </div>
);


/**
 * Navbar component: Renders a responsive navigation bar that acts as a bottom bar on mobile
 * and a sidebar on desktop.
 * @param {object} props - The component props.
 * @param {string} props.currentPage - The identifier of the currently active page.
 * @param {function} props.onNavigate - The callback function to change the current page.
 */
const Navbar = ({ currentPage, onNavigate }) => {
  return (
    <>
      {/* Mobile Navigation Bar (visible on screens smaller than 'md' breakpoint) */}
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

      {/* Desktop Sidebar Navigation (hidden on screens smaller than 'md' breakpoint) */}
      <div className="hidden md:flex flex-col items-center w-16 bg-white shadow-lg fixed h-full py-6 space-y-4 z-20 font-['Inter']">
        {/* Pinterest Logo at the top with increased top padding */}
        <div className="p-2 mb-4"> {/* Added mb-4 for space below the logo */}
          <img src={PinterestLogo} alt="Pinterest Logo" className="w-8 h-8 rounded-full" />
        </div>

        {/* Main navigation icons */}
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

        {/* Settings icon at the bottom, pushed by mt-auto */}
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
