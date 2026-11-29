import { FaExternalLinkAlt, FaTimes } from "react-icons/fa"
import type { Certificate } from "../../data/moments"
import Dialog from "./Dialog"
import { useLast } from "./useLast"

/**
 * Large certificate preview for image and PDF certificates. The PDF is only
 * loaded once the viewer opens, so certificates never slow down the page.
 */
function CertificateViewer({ certificate: current, onClose }: { certificate: Certificate | null; onClose: () => void }) {
    const certificate = useLast(current)

    return (
        <Dialog
            open={current !== null}
            onClose={onClose}
            label={certificate ? `Certificate: ${certificate.title}` : "Certificate"}
            className="resume-modal flex flex-col w-full max-w-4xl max-h-[92vh] rounded-2xl overflow-hidden shadow-2xl"
        >
            {certificate && (
                <>
                    <div className="resume-modal-header flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b">
                        <div className="min-w-0">
                            <h2 className="font-main font-semibold theme-text-primary text-base sm:text-lg truncate">{certificate.title}</h2>
                            <p className="font-main text-xs sm:text-sm theme-text-secondary truncate">
                                {certificate.issuer}
                                {certificate.date && ` · ${certificate.date}`}
                            </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                            <a
                                href={certificate.file}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex gap-2 items-center tracking-wide text-white bg-[#51a2ff] rounded-lg px-3 py-1.5 text-sm transition-colors duration-200 hover:bg-[#115eb6]"
                            >
                                <FaExternalLinkAlt className="w-3.5 h-3.5" />
                                <span className="hidden sm:inline">Open original</span>
                                <span className="sm:hidden">Open</span>
                            </a>
                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Close certificate"
                                className="resume-modal-close flex items-center justify-center theme-text-secondary rounded-lg w-9 h-9 transition-all duration-200 cursor-pointer"
                            >
                                <FaTimes className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {certificate.type === "pdf" ? (
                        <iframe
                            src={`${certificate.file}#toolbar=0&view=FitH`}
                            title={`${certificate.title} certificate`}
                            className="resume-modal-frame w-full h-[75vh]"
                        />
                    ) : (
                        <div className="resume-modal-frame flex items-center justify-center overflow-auto p-3 sm:p-6">
                            <img
                                src={certificate.file}
                                alt={`${certificate.title} certificate issued by ${certificate.issuer}`}
                                className="max-w-full max-h-[75vh] object-contain rounded-lg"
                            />
                        </div>
                    )}
                </>
            )}
        </Dialog>
    )
}

export default CertificateViewer
