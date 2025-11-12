const FloatingSocial = () => {
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
      <a
        href="https://api.whatsapp.com/send?phone=919014179714"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform duration-300 hover:shadow-glow"
        title="Chat on WhatsApp"
      >
        <i className="fab fa-whatsapp text-2xl"></i>
      </a>
      <a
        href="https://www.instagram.com/heron_embedded/"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform duration-300 hover:shadow-glow"
        title="Visit Instagram"
      >
        <i className="fab fa-instagram text-2xl"></i>
      </a>
    </div>
  );
};

export default FloatingSocial;
