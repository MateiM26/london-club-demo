// Vercel Speed Insights - Initialize tracking
// This script loads the Speed Insights tracker for performance monitoring
(function() {
  // Initialize the Speed Insights queue
  window.si = window.si || function() {
    (window.siq = window.siq || []).push(arguments);
  };
  
  // Load the Speed Insights script
  var script = document.createElement('script');
  script.defer = true;
  script.src = '/_vercel/speed-insights/script.js';
  
  // Append to head
  document.head.appendChild(script);
})();
