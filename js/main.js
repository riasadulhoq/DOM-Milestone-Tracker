// Parse milestone data from the global phData variable
const milestoneData = JSON.parse(phData).data;

console.log(milestoneData);

// Function to load and render all milestones into the DOM
const loadMilestones = () => {
  const milestonesDiv = document.querySelector(".milestones");
  //console.log(milestonesDiv);

  // Generate HTML for each milestone and its modules
  milestonesDiv.innerHTML = milestoneData
    .map(
      (milestone) =>
        `<div class="milestone border-b" id=${milestone._id}>
      <div class="flex">
        <div class="checkbox">
          <input type="checkbox" onClick="markMilestone(this,${
            milestone._id
          })"/>
        </div>
        <div onClick="showModules(this, ${milestone._id})">
          <p>
            ${milestone.name}
            <span>
              <i class="fas fa-chevron-down"></i>
            </span>
          </p>
        </div>
      </div>
      <div class="hidden_panel">
      ${milestone.modules
        .map(
          (module) =>
            `<div class="module border-b">
          <p>${module.name}</p>
        </div>`
        )
        .join("")}
        
      </div>
    </div>`
    )
    .join("");
};

// Load milestones on page load
loadMilestones();

// Function to toggle the visibility of modules for a selected milestone
const showModules = (selectedDiv, id) => {
  //   console.log(selectedDiv);
  // Get the modules panel for the current milestone
  const currentModules = selectedDiv.parentElement.nextElementSibling;
  //   console.log(currentModule);

  // Hide any currently shown modules panel
  //const milestonesDiv = document.querySelector(".milestones");
  const showClassElement = document.querySelector(".show");
  //console.log(showClassElement);
  if (!currentModules.classList.contains("show") && showClassElement) {
    showClassElement.classList.remove("show");
  }
  // Toggle the show class on the current modules panel
  currentModules.classList.toggle("show");

  // Handle active state for the selected milestone title
  const activeClassElement = document.querySelector(".active");

  if (!selectedDiv.classList.contains("active") && activeClassElement) {
    activeClassElement.classList.remove("active");
  }

  selectedDiv.classList.toggle("active");
  // Update the milestone details section
  milestoneDetails(id);
};

// Function to update the milestone details section with data for the selected milestone
function milestoneDetails(id) {
  //console.log(id);

  // Get the milestone details container
  const milestoneDetails = document.querySelector(".milestoneDetails");
  //   console.log(milestoneDetails);
  // Update the image with fade effect
  const imageElement = milestoneDetails.getElementsByTagName("img");
  imageElement[0].style.opacity = "0";
  imageElement[0].src = milestoneData[id].image;

  // Update the title
  const h1Element = milestoneDetails.querySelector("h1");
  //console.log(h1Element);
  h1Element.innerText = milestoneData[id].name;

  // Update the description
  const pElement = milestoneDetails.querySelector("p");
  pElement.innerText = milestoneData[id].description;
}

// Get the milestone image element
const imageElement = document.querySelector(".milestoneImage");
//console.log(imageElement);

// Add fade-in effect when the image loads
imageElement.addEventListener("load", () => {
  imageElement.style.opacity = "1";
});

// Function to handle marking a milestone as completed or incomplete
const markMilestone = (checkbox, id) => {
  // Select DOM elements
  const doneList = document.querySelector(".doneList");
  const milestonesDiv = document.querySelector(".milestones");
  const idElement = document.getElementById(id);
  const mainDiv = document.getElementById("mainDiv");
  const h3CompletedId = document.getElementById("h3Completed");

  //console.log(idElement);

  // If checkbox is checked, move milestone to completed list
  if (checkbox.checked) {
    // Remove from milestones list
    milestonesDiv.removeChild(idElement);
    // Add to done list
    doneList.appendChild(idElement);

    // Sort the done list by id
    [...doneList.children]
      .sort((a, b) => a.id - b.id)
      .forEach((node) => doneList.appendChild(node));
    //console.log(child);

    // If done list has items and no completed header exists, add it
    if (doneList.hasChildNodes() && h3CompletedId === null) {
      const h3Completed = document.createElement("h3");
      h3Completed.classList.add("title");
      h3Completed.id = "h3Completed";
      h3Completed.innerText = "Completed Milestone";
      // console.log(h3Completed);
      mainDiv.insertBefore(h3Completed, doneList);
    }
  } else {
    // If unchecked, move back to milestones list
    doneList.removeChild(idElement);
    milestonesDiv.appendChild(idElement);
    //console.log(milestonesDiv);

    // If done list is empty, remove the completed header
    if (doneList.children.length <= 0) {
      mainDiv.removeChild(h3Completed);
    }

    // Sort the milestones list by id
    [...milestonesDiv.children]
      .sort((a, b) => a.id - b.id)
      .forEach((node) => milestonesDiv.appendChild(node));
  }
};
