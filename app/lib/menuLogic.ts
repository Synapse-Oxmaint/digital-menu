// Menu interaction logic using useEffect to handle the DOM operations

export const useMenuToggle = () => {
  // This hook handles the menu toggle functionality
  // In React/Next.js, we don't manipulate DOM directly after initial render
  // This will be handled via React state in a more idiomatic way
};

// Export a helper function that could be used in a component if needed
export const toggleSubDishes = (subDishes: HTMLElement | null) => {
  if (!subDishes) return;
  
  subDishes.classList.toggle('collapsed');
  
  // Hide other open sub-dishes before showing the selected one
  const allSubDishes = document.querySelectorAll<HTMLElement>('.sub-dishes');
  allSubDishes.forEach(dish => {
    if (dish !== subDishes && !dish.classList.contains('collapsed')) {
      dish.classList.add('collapsed');
    }
  });
};

// Export a function to set viewport width for desktop site mode on mobile
export const setMobileViewport = () => {
  if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
    const viewport = document.querySelector("meta[name=viewport]");
    if (viewport) {
      viewport.setAttribute('content', 'width=1024');
    }
  }
};

// Initial setup when the app loads
export const initializeMenu = () => {
  // Set mobile viewport if needed
  setMobileViewport();
  
  // Add event listeners to all head dishes
  // In React, we would do this via onClick in the JSX element
  const headDishes = document.querySelectorAll('.head-dish');
  headDishes.forEach(headDish => {
    headDish.addEventListener('click', function() {
      const subDishes = this.nextElementSibling as HTMLElement;
      toggleSubDishes(subDishes);
    });
  });
};
