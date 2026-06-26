import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaMapMarkerAlt, FaBriefcase } from "react-icons/fa";
import toast from "react-hot-toast";


const Contact = () => {
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        toast.success("Message sent successfully!");
        form.current.reset();
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        toast.error(error.text || error.message || "Something went wrong");
      });
  };
  return (
    <section
      id="contact"
      className="min-h-screen flex items-center px-6 lg:px-10 py-20"
    >
      <div className="max-w-7xl mx-auto w-full">

        {/* Heading */}

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold">
            Get In{" "}
            <span className="text-[var(--main-color)]">
              Touch
            </span>
          </h2>

          <p className="text-gray-400 mt-4">
            Let's discuss your next project or opportunity.
          </p>

        </div>

        {/* Main Layout */}

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* LEFT SIDE */}

          <div className="space-y-6">

            <div className="p-6 rounded-2xl border border-white/10 bg-[var(--second-bg-color)]">

              <FaEnvelope className="text-[var(--main-color)] text-2xl mb-4" />

              <h3 className="text-xl font-semibold">
                Email
              </h3>


              {/* ye change karna */}
              
              <p className="text-gray-400 mt-2">
                deviljokerdevil12341234@gmail.com  
              </p>

            </div>

            <div className="p-6 rounded-2xl border border-white/10 bg-[var(--second-bg-color)]">

              <FaMapMarkerAlt className="text-[var(--main-color)] text-2xl mb-4" />

              <h3 className="text-xl font-semibold">
                Location
              </h3>

              <p className="text-gray-400 mt-2">
                Haryana, India
              </p>

            </div>

            <div className="p-6 rounded-2xl border border-white/10 bg-[var(--second-bg-color)]">

              <FaBriefcase className="text-[var(--main-color)] text-2xl mb-4" />

              <h3 className="text-xl font-semibold">
                Availability
              </h3>

              <p className="text-gray-400 mt-2">
                Open to Freelance & Internship Opportunities
              </p>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <form
            ref={form}
            onSubmit={sendEmail}
            className="
            p-8
            rounded-2xl
            border border-white/10
            bg-[var(--second-bg-color)]
            space-y-6
            "
          >

            <input
              name="name"
              type="text"
              placeholder="Your Name"
              className="
              w-full
              p-4
              rounded-xl
              bg-transparent
              border border-white/10
              outline-none
              "
            />

            <input
              name="email"
              type="email"
              placeholder="Your Email"
              className="
              w-full
              p-4
              rounded-xl
              bg-transparent
              border border-white/10
              outline-none
              "
            />

            <textarea
              name="message"
              rows="6"
              placeholder="Your Message"
              className="
              w-full
              p-4
              rounded-xl
              bg-transparent
              border border-white/10
              outline-none
              resize-none
              "
            />

            <button
              type="submit"
              className="
              px-8 py-4
              rounded-full
              bg-[var(--main-color)]
              text-black
              font-semibold
              hover:shadow-[0_0_20px_var(--main-color)]
              transition-all duration-300
              "
            >
              Send Message →
            </button>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;