function flatDeep(arr, d = 1) {
    return d > 0 ? arr.reduce((acc, val) => acc.concat(Array.isArray(val) ? flatDeep(val, d - 1) : val), [])
                 : arr.slice();
}

const slugify = function(text) {
    return text
      .toString()
      .toLowerCase()
      .replace(/\s+/g, '-') // Replace spaces with -
      .replace(/[^\w-]+/g, '') // Remove all non-word chars
      .replace(/--+/g, '-') // Replace multiple - with single -
      .replace(/^-+/, '') // Trim - from start of text
      .replace(/-+$/, '') // Trim - from end of text
}

const getSiblings = function (elem) {
	var siblings = [];
	var sibling = elem.parentNode.firstChild;
	while (sibling) {
		if (sibling.nodeType === 1 && sibling !== elem) {
			siblings.push(sibling);
		}
		sibling = sibling.nextSibling;
	}
	return siblings;
};

const getClosest = function (elem, selector) {
	for (; elem && elem !== document; elem = elem.parentNode) {
		if (elem.matches(selector)) return elem;
	}
	return null;
};

// Running animations, so a new tap can cancel the old one
const running = new WeakMap();

const ANIMATED_PROPS = [
	"height", "padding-top", "padding-bottom", "margin-top", "margin-bottom",
	"overflow", "transition-duration", "transition-property",
];

function cleanup(element) {
	ANIMATED_PROPS.forEach((prop) => element.style.removeProperty(prop));
}

function cancelRunning(element) {
	const current = running.get(element);
	if (!current) return;
	window.clearTimeout(current.timer);
	current.resolve(current.opening);
	running.delete(element);
}

function animate(element, opening, duration) {
	// Read height before cancelling, so closing starts from the current position
	const currentHeight = element.offsetHeight;
	cancelRunning(element);
	cleanup(element);

	if (opening) {
		element.style.removeProperty("display");
		if (window.getComputedStyle(element).display === "none") {
			element.style.display = "block";
		}
	}

	const height = opening ? element.offsetHeight : currentHeight;
	const collapse = () => {
		element.style.height = "0px";
		element.style.paddingTop = "0px";
		element.style.paddingBottom = "0px";
		element.style.marginTop = "0px";
		element.style.marginBottom = "0px";
	};

	element.style.overflow = "hidden";
	if (opening) collapse();
	else element.style.height = height + "px";

	element.offsetHeight; // force reflow once
	element.style.transitionProperty = "height, margin, padding";
	element.style.transitionDuration = duration + "ms";

	if (opening) {
		cleanupSpacing(element);
		element.style.height = height + "px";
	} else {
		collapse();
	}

	return new Promise((resolve) => {
		const timer = window.setTimeout(() => {
			if (!opening) element.style.display = "none";
			cleanup(element);
			running.delete(element);
			resolve(opening);
		}, duration);
		running.set(element, { timer, resolve, opening });
	});
}

function cleanupSpacing(element) {
	["padding-top", "padding-bottom", "margin-top", "margin-bottom"].forEach((prop) =>
		element.style.removeProperty(prop)
	);
}

function slideUp(element, duration = 250) {
	return animate(element, false, duration);
}

function slideDown(element, duration = 250) {
	return animate(element, true, duration);
}

function slideToggle(element, duration = 250) {
	const current = running.get(element);
	const isClosed = current
		? !current.opening
		: window.getComputedStyle(element).display === "none";
	return isClosed ? slideDown(element, duration) : slideUp(element, duration);
}

function containsObject(obj, list) {
    var i;
    for (i = 0; i < list.length; i++) {
        if (list[i].slug === obj.slug) {
            return i;
        }
    }

    return -1;
}

export {containsObject, flatDeep, slugify, getSiblings, getClosest, slideUp, slideDown, slideToggle}