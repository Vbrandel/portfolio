import { IoIosSend } from "react-icons/io";
import { FaLinkedinIn } from "react-icons/fa";

export const ContactUs = () => {
  return (
    <div className="flex items-center justify-between gap-6" id="contact">
      <div>
        <h2 className="flex items-center gap-1 text-3xl font-bold text-stone-200">
          <IoIosSend className="shrink-0" aria-hidden="true" />
          Envie de collaborer ?
        </h2>
        <p className="text-lg font-semibold text-stone-200">
          Contactez-moi par mail ou sur mes réseaux
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <a
          href="mailto:v.brandel76@gmail.com"
          aria-label="M’envoyer un e-mail"
          className="flex items-center gap-2 rounded-lg bg-stone-800 px-6 py-3 text-base text-stone-200 transition hover:bg-stone-700"
        >
          <IoIosSend aria-hidden="true" />
          E-mail
        </a>

        <a
          href="https://www.linkedin.com/in/virgil-brandel-8530831b8/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="flex items-center gap-2 rounded-lg bg-card px-6 py-3 text-base font-semibold text-stone-900 transition hover:bg-stone-100"
        >
          <FaLinkedinIn aria-hidden="true" />
          Linked In
        </a>
      </div>
    </div>
  );
};