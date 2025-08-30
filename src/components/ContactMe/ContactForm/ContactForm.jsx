// import React, { useState } from "react";
// import "./ContactForm.css";
// import emailjs from "@emailjs/browser";
// import { Slide, toast } from "react-toastify";
// import Toast from "../../Toast/Toast";

// function ContactForm() {
//   const [firstName, setFirstName] = useState("");
//   const [lastName, setLastName] = useState("");
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const serviceId = "service_sl6d0h9";
//     const templateId = "template_51fd2md";
//     const publicKey = "Wuyyfq_wopqsyN_0B";

//     const templateParams = {
//       from_firstname: firstName,
//       from_lastname: lastName,
//       from_email: email,
//       to_name: "Khizar Ali Developer",
//       from_message: message,
//     };

//     emailjs
//       .send(serviceId, templateId, templateParams, publicKey)
//       .then((response) => {
//         console.log("Email Sent", response);
//         setFirstName("");
//         setLastName("");
//         setEmail("");
//         setMessage("");
//         toast.success("Your Message Sent!", {
//           position: "top-right",
//           autoClose: 3000,
//           hideProgressBar: false,
//           closeOnClick: true,
//           pauseOnHover: true,
//           draggable: true,
//           progress: undefined,
//           theme: "dark",
//           transition: Slide,
//         });
//       })
//       .catch((error) => {
//         console.log("some error", error);
//       });
//   };

//   return (
//     <>
//       <div className="contact-form-content">
//         <form onSubmit={handleSubmit}>
//           <div className="name-container">
//             <input
//               type="text"
//               name="firstname"
//               placeholder="First Name"
//               onChange={(e) => {
//                 setFirstName(e.target.value);
//               }}
//             />
//             <input
//               type="text"
//               name="lastname"
//               placeholder="Last Name"
//               onChange={(e) => {
//                 setLastName(e.target.value);
//               }}
//             />
//           </div>

//           <input
//             type="text"
//             name="email"
//             placeholder="Email"
//             onChange={(e) => {
//               setEmail(e.target.value);
//             }}
//           />
//           <textarea
//             type="text"
//             name="message"
//             placeholder="Message"
//             rows={3}
//             onChange={(e) => {
//               setMessage(e.target.value);
//             }}
//           />

//           <button type="submit">Send Message</button>
//           <Toast />
//         </form>
//       </div>
//     </>
//   );
// }

// export default ContactForm;
