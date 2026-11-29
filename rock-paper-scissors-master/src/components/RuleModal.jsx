function RulesModal({ onClose }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

            {/* MODAL CONTAINER */}
            <div className="relative flex h-full w-full flex-col items-center justify-center bg-white p-8 md:h-auto md:w-[400px] md:rounded-xl">

                {/* HEADING */}
                <h2 className="mb-16 text-3xl font-bold tracking-wider text-[#3b4262] md:mb-10">
                    RULES
                </h2>

                {/* RULES IMAGE */}
                <img
                    src="/images/image-rules.svg"
                    alt="Rock Paper Scissors game rules"
                    className="w-full max-w-[320px]"
                />

                {/* CLOSE BUTTON */}
                <button
                    onClick={onClose}
                    aria-label="Close rules"
                    className="mt-auto md:absolute md:right-8 md:top-8 md:mt-0"
                >
                    <img
                        src="/images/icon-close.svg"
                        alt=""
                        className="h-5 w-5"
                    />
                </button>

            </div>
        </div>
    );
}

export default RulesModal;