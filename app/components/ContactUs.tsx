
import { IoIosSend } from "react-icons/io";
import { FaLinkedinIn } from "react-icons/fa";

export const ContactUs = () => {
  return (
    <div
      className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
      id="contact"
    >
      <div>
        <h2 className="flex items-center gap-1 text-2xl font-bold text-stone-200 sm:text-3xl">
          <IoIosSend className="shrink-0" aria-hidden="true" />
          Envie de collaborer ?
        </h2>

        <p className="text-base font-semibold text-stone-200 sm:text-lg">
          Contactez-moi par mail ou sur mes réseaux
        </p>
      </div>

      <div className="flex w-full shrink-0 gap-3 sm:w-auto">
        <a
          href="mailto:v.brandel76@gmail.com"
          aria-label="M’envoyer un e-mail"
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-stone-800 px-4 py-3 text-base text-stone-200 transition hover:bg-stone-700 sm:flex-none sm:px-6"
        >
          <IoIosSend aria-hidden="true" />
          E-mail
        </a>

        <a
          href="https://www.linkedin.com/in/virgil-brandel-8530831b8/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-card px-4 py-3 text-base font-semibold text-stone-900 transition hover:bg-stone-100 sm:flex-none sm:px-6"
        >
          <FaLinkedinIn aria-hidden="true" />
          LinkedIn
        </a>
      </div>
    </div>
  );
};
