 import React from "react";
import { Form } from "react-router";


export const contactFormData=async({request})=>{
  try {
    const res = await request.formData()  // Get form data
    const data=Object.fromEntries(res) // conver for data into object 
    console.log(data);

    return null
    
    
  } catch (error) {
    console.log(error);
    
    
  }
}
const Contact = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-600 via-blue-700 to-neutral-900 px-4 py-10">
      <div className="w-full max-w-lg bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-lg p-8 text-white">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-red-400 bg-clip-text text-transparent">
            Contact Form
          </h2>
          <p className="text-gray-300 text-sm">
            Get in touch with us — we’re always here to help you.
          </p>
        </div>

        {/* Form */}
        <Form action="/contact" method="post" className="space-y-6">
          <div className="flex flex-col gap-4">
            <label htmlFor="fullName" className="flex flex-col">
              <span className="text-sm font-medium text-gray-200 mb-1">
                Full Name
              </span>
              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="Your Full Name"
                required
                className="px-4 py-2 rounded-lg bg-white/10 border border-gray-500 focus:border-blue-500 focus:ring focus:ring-blue-500/30 outline-none placeholder-gray-400"
              />
            </label>

            <label htmlFor="email" className="flex flex-col">
              <span className="text-sm font-medium text-gray-200 mb-1">
                Email Address
              </span>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Your Email"
                required
                className="px-4 py-2 rounded-lg bg-white/10 border border-gray-500 focus:border-blue-500 focus:ring focus:ring-blue-500/30 outline-none placeholder-gray-400"
              />
            </label>
          </div>

          <div className="flex flex-col">
            <label htmlFor="description" className="text-sm font-medium text-gray-200 mb-1">
              Message
            </label>
            <textarea
              name="description"
              id="description"
              placeholder="Write your message here..."
              rows="5"
              className="px-4 py-2 rounded-lg bg-white/10 border border-gray-500 focus:border-blue-500 focus:ring focus:ring-blue-500/30 outline-none placeholder-gray-400 resize-none"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-gradient-to-r from-blue-500 to-red-500 hover:from-blue-600 hover:to-red-600 transition-all font-semibold text-white shadow-md"
          >
            Send Message
          </button>
        </Form>
      </div>
    </section>
  );
};

export default Contact;
