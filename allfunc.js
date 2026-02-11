/*DARKMODE*/
let darkmode = localStorage.getItem("dark-mode");
const themeSwitch = document.getElementById("theme-switch");

const enableDarkmode = () => {
  document.body.classList.add("dark-mode");
  localStorage.setItem("dark-mode", "active"); 
};

const disableDarkmode = () => {
  document.body.classList.remove("dark-mode");
  localStorage.setItem("dark-mode", "inactive");
};


if (darkmode === "active") {
  enableDarkmode();
}

themeSwitch.addEventListener("click", () => {
  darkmode = localStorage.getItem("dark-mode"); 
  darkmode !== "active" ? enableDarkmode() : disableDarkmode();
});

/*NAVBAR HAMBURGER*/
const navbar = document.getElementById("navbar");

const hamburger = document.createElement("div");
hamburger.innerHTML = "☰";
hamburger.style.fontSize = "28px";
hamburger.style.cursor = "pointer";
hamburger.style.color = "white";
hamburger.style.position = "fixed";
hamburger.style.top = "5px";
hamburger.style.left = "20px";
hamburger.style.zIndex = "2000";
hamburger.style.display = "none";

document.body.appendChild(hamburger);

const links = navbar.querySelectorAll("a");

function handleResponsiveNav() {
  if (window.innerWidth <= 768) {

    hamburger.style.display = "block";

    links.forEach(link => {
      link.style.display = "none";
    });

    hamburger.onclick = () => {
      const isOpen = links[0].style.display === "block";

      if (!isOpen) {
        links.forEach(link => {
          link.style.display = "block";
          link.style.textAlign = "center";
          link.style.margin = "15px 0";
        });

        navbar.style.flexDirection = "column";
        navbar.style.alignItems = "center";
      } else {
        links.forEach(link => {
          link.style.display = "none";
        });
      }
    };

  } else {
    hamburger.style.display = "none";

    links.forEach(link => {
      link.removeAttribute("style");
    });

    navbar.removeAttribute("style");
  }
}

window.addEventListener("resize", handleResponsiveNav);
window.addEventListener("load", handleResponsiveNav);


/*SUBMIT FORM*/
const submitBtn = document.getElementById("submit");
const textboxes = document.querySelectorAll("#textbox");

submitBtn.addEventListener("click", function (e) {
  e.preventDefault();

  const email = textboxes[0].value.trim();
  const message = textboxes[1].value.trim();

  if (!email || !message) {
    alert("Please fill all fields.");
    return;
  }

  fetch("https://formsubmit.co/ajax/basuishani.2020@gmail.com", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify({
      email: email,
      message: message,
      _captcha: "false"
    })
  })
    .then(response => response.json())
    .then(data => {
      alert("Message sent successfully 💌");
      textboxes[0].value = "";
      textboxes[1].value = "";
    })
    .catch(error => {
      alert("Something went wrong. Try again.");
    });
});
