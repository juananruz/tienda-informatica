'use client'
import { useRef } from 'react'

export const Modal = ({ children, trigger, className = "" }) => {
    const dialogRef = useRef(null)

    const openDialog = () => dialogRef.current?.showModal()
    const closeDialog = () => dialogRef.current?.close()

    const handleDialogClick = (e) => {
        if (e.target === dialogRef.current) {
            closeDialog()
        }
    }

    return (
        <>

            <div
                onClick={openDialog}
                className={`inline-block w-fit cursor-pointer ${className}`}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && openDialog()}
            >
                {trigger}
            </div >

            <dialog
                ref={dialogRef}
                onClick={handleDialogClick}

                className="
                    m-auto w-[clamp(500px,50%,1000px)]
                    overflow-hidden rounded-lg p-0
                    outline-none
                    shadow-md shadow-neutral-400/50

                    opacity-0 scale-95
                    transition-[opacity,transform,display,overlay]
                    duration-500
                    ease-out

                    open:opacity-100
                    open:scale-100

                    starting:open:opacity-0
                    starting:open:scale-95

                    backdrop:bg-black/0
                    open:backdrop:bg-black/50
                    backdrop:transition-[background-color,display,overlay]
                    backdrop:duration-500
                "

            >

                <div className="relative p-6 max-h-[85vh] overflow-y-auto">

                    <button
                        onClick={closeDialog}
                        type="button"
                        aria-label="Cerrar modal"
                        className="absolute top-4 right-4 cursor-pointer text-gray-500 hover:text-gray-800 transition-colors"
                    >
                        ❌
                    </button>

                    {children}
                </div>
            </dialog>
        </>
    )
}
