// script.js

/**
 * Recursively creates a DOM element from a component definition object.
 * @param {object} component - The component definition object.
 * @returns {HTMLElement} The created DOM element.
 */
function createDomElement(component) {
  if (!component || !component.type) {
    return null;
  }

  let element;

  // Special handling for the 'Image' type
  if (component.type === 'Image') {
    element = document.createElement('img');
    if (component.props) {
      // Apply image properties as attributes
      Object.keys(component.props).forEach((key) => {
        element.setAttribute(key, component.props[key]);
      });
      // Also set style for proper aspect ratio/sizing (optional)
      if (component.props.width && component.props.height) {
        // Set a basic aspect ratio for potential CSS use
        element.style.aspectRatio = `${component.props.width} / ${component.props.height}`;
      }
    }
  } else {
    // Standard DOM element (div, section, etc.)
    element = document.createElement(component.type);

    // Apply class name(s)
    if (component.className) {
      element.className = component.className;
    }

    // Apply custom attributes (like data-rellax-*)
    if (component.attributes) {
      Object.keys(component.attributes).forEach((key) => {
        element.setAttribute(key, component.attributes[key]);
      });
    }
  }

  // Process children
  if (component.children) {
    let childrenToProcess = Array.isArray(component.children) ? component.children : [component.children];

    childrenToProcess.forEach((child) => {
      const childElement = createDomElement(child);
      if (childElement) {
        element.appendChild(childElement);
      }
    });
  }

  return element;
}

// Wait for the DOM to be fully loaded before inserting the content
document.addEventListener('DOMContentLoaded', () => {
  // 1. Get the root element
  const appRoot = document.getElementById('app-root');

  if (!appRoot) {
    console.error('Root element #app-root not found.');
    return;
  }

  // 2. Build the DOM structure from the data
  const showcaseElement = createDomElement(showcaseSection);

  // 3. Append the new structure to the root
  if (showcaseElement) {
    appRoot.appendChild(showcaseElement);
    console.log('Showcase section successfully rendered!');
  }
});
