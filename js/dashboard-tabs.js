document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
  const views = document.querySelectorAll('.dashboard-view');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Get the target view ID from data-target attribute
      const targetId = item.getAttribute('data-target');
      if (!targetId) return;

      // Remove active class from all nav items and views
      navItems.forEach(nav => nav.classList.remove('active'));
      views.forEach(view => view.classList.remove('active'));

      // Add active class to clicked nav item and target view
      item.classList.add('active');
      const targetView = document.getElementById(targetId);
      if (targetView) {
        targetView.classList.add('active');
        
        // Re-trigger animation by removing and re-adding the view
        targetView.style.animation = 'none';
        targetView.offsetHeight; // trigger reflow
        targetView.style.animation = null;
      }
    });
  });
});
