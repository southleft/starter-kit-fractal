/**
 * toggleClasses()
 *
 * @description
 * toggle specific classes based on data-attr of clicked element
 *
 * @requires
 * 'js-toggle' class and a data-attr with the element to be
 * toggled's class name both applied to the clicked element
 *
 * @example
 * <span class="js-toggle" data-toggled="toggled-class">Toggler</span>
 * <div class="toggled-class">This element's class will be toggled</div>
 *
 * @param {Element} element - element to toggle.
 */
function toggleClasses(element) {
  const togglePrefix = element.dataset.prefix || "this";
  let toggled = null;

  // If the element you need toggled is relative to the toggle, add the
  // .js-this class to the parent element and "this" to the data-toggled attr.
  if (element.dataset.toggled == "this") {
    toggled = [...element.closest(".js-this")];
  } else {
    toggled = [...document.querySelectorAll(element.dataset.toggled)];
  }
  if (element.getAttribute("aria-expanded") == "true") {
    element.setAttribute("aria-expanded", "true");
  } else {
    element.setAttribute("aria-expanded", "false");
  }
  element.classList.toggle(togglePrefix + "-is-active");

  if (toggled && toggled.length) {
    toggled.forEach((el) => {
      el.classList.toggle(togglePrefix + "-is-active");
    });
  }

  // Remove a class on another element, if needed.
  if (element.dataset.removeClass) {
    document
      .querySelector("." + element.dataset.removeClass)
      .classList.remove(element.dataset.removeClass);
  }
}

function setUtilities(parentEl) {
  // Toggle class
  [
    ...parentEl.querySelectorAll(".js-toggle:not(.js-toggle--initialized)"),
  ].forEach((el) => {
    el.classList.add("js-toggle--initialized");
    el.addEventListener("click", (e) => {
      if (!el.classList.contains("js-not-stop")) {
        e.preventDefault();
        e.stopPropagation();
      }
      toggleClasses(el);
    });
  });

  // Toggle parent class
  [
    ...parentEl.querySelectorAll(
      ".js-toggle-parent:not(.js-toggle-parent--initialized)"
    ),
  ].forEach((el) => {
    el.classList.add("js-toggle-parent--initialized");
    el.addEventListener("click", (e) => {
      if (!el.classList.contains("js-not-stop")) {
        e.preventDefault();
      }
      el.classList.toggle("this-is-active");
      el.parentElement.classList.toggle("this-is-active");

      // Toggle height for accordions.
      if (el.parentElement.classList.contains("js-accordion-item")) {
        el.parentElement.querySelector(".js-accordion-content").style.height = 0 + 'px';
        if (el.parentElement.classList.contains("this-is-active")) {
          var containerHeight = el.parentElement.querySelector(".js-accordion-content").scrollHeight;
          el.parentElement.querySelector(".js-accordion-content").style.height = containerHeight + 'px';
        }
      }
    });

    // Add active state for accordions.
    if (el.parentElement.classList.contains("js-accordion-item") && el.parentElement.classList.contains("this-is-active")) {
      if (el.parentElement.classList.contains("this-is-active")) {
        var containerHeight = el.parentElement.querySelector(".js-accordion-content").scrollHeight;
        el.parentElement.querySelector(".js-accordion-content").style.height = containerHeight + 'px';
      }
    }

  });
}

setUtilities(document);
