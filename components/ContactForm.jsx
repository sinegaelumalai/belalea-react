import { useState } from "react";
import { motion } from "framer-motion";

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim())
      newErrors.name = "Name is required.";

    if (!form.email.trim())
      newErrors.email = "Email is required.";
    else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)
    )
      newErrors.email = "Invalid email address.";

    if (!form.subject.trim())
      newErrors.subject = "Subject is required.";

    if (!form.message.trim())
      newErrors.message = "Message is required.";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    alert("Message Sent Successfully!");

    setForm({
      name: "",
      email: "",
      company: "",
      subject: "",
      message: "",
    });

    setErrors({});
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-10"
        >

          <div className="grid md:grid-cols-2 gap-8">

            <div>
              <label className="font-semibold text-[#21465B]">
                Name *
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full mt-3 border border-[#8BC89D] rounded-2xl px-6 py-5 outline-none"
              />

              <p className="text-red-500 text-sm mt-2">
                {errors.name}
              </p>
            </div>

            <div>
              <label className="font-semibold text-[#21465B]">
                Email *
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="example@email.com"
                className="w-full mt-3 border border-[#8BC89D] rounded-2xl px-6 py-5 outline-none"
              />

              <p className="text-red-500 text-sm mt-2">
                {errors.email}
              </p>
            </div>

            <div>
              <label className="font-semibold text-[#21465B]">
                Company
              </label>

              <input
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="Company Name"
                className="w-full mt-3 border border-[#8BC89D] rounded-2xl px-6 py-5 outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-[#21465B]">
                Subject *
              </label>

              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Write your subject"
                className="w-full mt-3 border border-[#8BC89D] rounded-2xl px-6 py-5 outline-none"
              />

              <p className="text-red-500 text-sm mt-2">
                {errors.subject}
              </p>
            </div>

          </div>

          <div>
            <label className="font-semibold text-[#21465B]">
              Message *
            </label>

            <textarea
              rows="8"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message..."
              className="w-full mt-3 border border-[#8BC89D] rounded-2xl px-6 py-5 outline-none resize-none"
            />

            <p className="text-red-500 text-sm mt-2">
              {errors.message}
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="bg-[#21465B] text-white px-12 py-5 rounded-2xl font-semibold"
          >
            Send Message
          </motion.button>

        </motion.form>

      </div>
    </section>
  );
};

export default ContactForm;