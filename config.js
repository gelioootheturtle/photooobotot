// I-edit lang ang file na ito. Tingnan ang README.md para sa setup.
window.BOOTH_CONFIG = {
  EVENT_NAME: "Aeirryz Kai’s Christening & 1st Birthday",
  COUNTDOWN: 5,            // seconds bago kumuha ng photo
  RESET_AFTER: 30,         // seconds bago bumalik sa umpisa para sa susunod na guest
  AUTO_DOWNLOAD: true,     // auto-save ng photo sa Downloads ng laptop (backup)

  // 1) Cloudinary (taga-upload ng photo, libre) - unsigned upload preset
  CLOUDINARY_CLOUD: "",    // hal. "dxxxxxxx"
  CLOUDINARY_PRESET: "",   // hal. "photobooth"

  // 2) EmailJS (taga-send ng email, libre)
  EMAILJS_PUBLIC_KEY: "",
  EMAILJS_SERVICE_ID: "",
  EMAILJS_TEMPLATE_ID: ""
};
