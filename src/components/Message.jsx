// Full-page message for missing pages, products and batches
const Message = ({ title, text, children }) => (
  <section className="bg-leaf-50 min-h-[65vh]">
    <div className="page py-16 md:py-24">
      <h1 className="font-display text-5xl md:text-6xl leading-none text-leaf-900">
        {title}
      </h1>
      <p className="mt-5 text-xl max-w-lg">{text}</p>
      <div className="mt-8 flex flex-wrap gap-3">{children}</div>
    </div>
  </section>
);

export default Message;
