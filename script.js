// Load configuration and update the page
async function loadConfig() {
	try {
		const response = await fetch("config.json");
		const config = await response.json();

		updateStatus(config);
		updateLastModified(config);
	} catch (error) {
		console.error("Error loading configuration:", error);
		showError();
	}
}

function updateStatus(config) {
	const statusCard = document.getElementById("status-indicator");
	const statusTitle = statusCard.querySelector(".status-title");
	const statusMessage = statusCard.querySelector(".status-message");

	// Remove all status classes and add the current one
	statusCard.classList.remove("active", "migrating", "offline");
	statusCard.classList.add(config.status);

	// Update status text
	statusTitle.textContent = config.statusTitle;
	statusMessage.textContent = config.statusMessage;

	// Show/hide server info
	const serverInfoCard = document.getElementById("server-info");
	if (config.showServerInfo && config.serverInfo) {
		serverInfoCard.style.display = "block";
		serverInfoCard.querySelector(".info-content").innerHTML = config.serverInfo;
	} else {
		serverInfoCard.style.display = "none";
	}

	// Show/hide contact info
	const contactCard = document.getElementById("contact-info");
	if (config.showContactInfo && config.contactInfo) {
		contactCard.style.display = "block";
		contactCard.querySelector(".contact-content").innerHTML =
			config.contactInfo;
	} else {
		contactCard.style.display = "none";
	}

	// Show/hide additional info
	const additionalCard = document.getElementById("additional-info");
	if (config.showAdditionalInfo && config.additionalInfo) {
		additionalCard.style.display = "block";
		additionalCard.querySelector(".additional-content").innerHTML =
			config.additionalInfo;
	} else {
		additionalCard.style.display = "none";
	}
}

function updateLastModified(config) {
	const lastUpdatedElement = document.getElementById("last-updated");
	if (config.lastUpdated) {
		lastUpdatedElement.textContent = config.lastUpdated;
	} else {
		const now = new Date().toLocaleString();
		lastUpdatedElement.textContent = now;
	}
}

function showError() {
	const statusCard = document.getElementById("status-indicator");
	const statusTitle = statusCard.querySelector(".status-title");
	const statusMessage = statusCard.querySelector(".status-message");

	statusCard.classList.add("offline");
	statusTitle.textContent = "Error Loading Status";
	statusMessage.textContent =
		"Unable to load the current server status. Please try again later.";
}

// Load configuration when page loads
document.addEventListener("DOMContentLoaded", loadConfig);
