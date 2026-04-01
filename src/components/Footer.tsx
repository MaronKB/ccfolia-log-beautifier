import ExportPdf from "./Modals/ExportPdf.tsx";
import OptionsModal from "./Modals/Options.tsx";
import {JSX, useState} from "react";
import styles from "../styles/Footer.module.scss";
import {Getters, Setters} from "../Types.tsx";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCopyright, faFileCode, faFilePdf, faGear, faRotateLeft} from "@fortawesome/free-solid-svg-icons";
import ReactDomServer from "react-dom/server";

export default function Footer({getters, setters, reset, setIsPrinting, triggerLoading, createChatMessages}: { getters: Getters, setters: Setters, reset: () => void, setIsPrinting: (isPrinting: boolean) => void, triggerLoading: (isLoading: boolean) => void, createChatMessages: ({start, end, isExporting}: {start?: number, end?: number, isExporting?: boolean}) => JSX.Element[] | undefined }) {

    const [isOptionOpened, setIsOptionOpened] = useState<boolean>(false);
    const [isModalOpened, setIsModalOpened] = useState<boolean>(false);

    const css = ".chats,.chats .avatar img,.chats .avatar span{width:100%;height:100%}.chats .actor,.chats .channel{font-weight:700}@font-face{font-family:Pretendard-Regular;src:url('https://fastly.jsdelivr.net/gh/Project-Noonnu/noonfonts_2107@1.1/Pretendard-Regular.woff') format('woff');font-weight:400;font-style:normal}.chats{display:flex;flex-direction:column;justify-content:flex-start;align-items:center;padding:0 15px;overflow-y:auto;font-family:Pretendard-Regular,sans-serif}.chats .chat{position:relative;width:100%;display:flex;padding:0 10px}.chats .chat.desc{justify-content:center;font-style:italic;text-align:center}.chats .channel{flex:none;display:flex;justify-content:center;align-items:center;font-size:8px;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#fff;background:#1a1a1a;border-radius:1px;z-index:2}.chats .avatar{position:relative;flex:none;background:#fff;overflow:hidden;}.chats .avatar input{display:none}.chats .avatar img{object-fit:cover}.chats .avatar span{position:absolute;top:0;left:0;display:flex;justify-content:center;align-items:center;color:#fff;background:#0007;opacity:0;pointer-events:none;z-index:1}.chats .avatar:hover span{opacity:1}.chats .line{flex:1}.chats.roll20{color:#000;background:#e3e3e3}.chats.roll20 .chat{gap:5px;font-size:14px;padding:4px 20px 4px 10px;border-width:1px 0;border-style:solid;border-color:#0001}.chats.roll20 .chat.desc{color:#666}.chats.roll20 .channel{width:14px;height:28px;writing-mode:vertical-lr}.chats.roll20 .avatar{width:28px;height:28px;border-radius:2px}.chats.roll20 .line{line-height:18px;margin:4px 0}.chats.roll20 .actor{margin:0 4px 0 0}.chats.roll20 .actor::after{content:':'}.chats.ccfolia,.chats.etc{color:#fff;background:#2f3136}.chats.ccfolia .chat{gap:16px;font-size:14px;padding:8px 16px;border-bottom:1px solid;border-image:linear-gradient(90deg,transparent 30px,#fff2 30px calc(100% - 30px),transparent calc(100% - 30px)) 1}.chats.ccfolia .chat.desc{color:#999}.chats.ccfolia .channel{position:absolute;top:0;left:5px;height:14px;padding:0 4px}.chats.ccfolia .avatar{width:40px;height:40px;border-radius:3px}.chats.ccfolia .line{display:flex;flex-direction:column;line-height:21px;margin:0 0 4px}.chats.ccfolia .line:last-child{margin:0}.chats.ccfolia .actor{width:100%;display:flex;justify-content:flex-start;align-items:center;margin:0 0 3px}.chats.mrkb{color:#fff;background:#1a1a1a;padding:5px 10px}.chats.mrkb .chat{flex-direction:column;background:0 0;padding:0 5px;margin:4px 0}.chats.mrkb .header{width:100%;height:36px;display:flex;justify-content:flex-start;align-items:center;gap:0 5px;font-size:16px;line-height:20px;margin:5px 0}.chats.mrkb .channel{width:fit-content;height:12px;background:0 0}.chats.mrkb .line{flex:1;font-size:14px;line-height:20px;margin:4px 0}.chats.mrkb .avatar{width:36px;height:36px;border-radius:5px}.chats.etc .channel{height:14px;padding:0 4px}.chats.etc .line{flex:1;line-height:18px;margin:4px 0}"

    const exportHtml = () => {
        const chatMessages = createChatMessages({isExporting: true})?.map(chat => ReactDomServer.renderToString(chat)) || [];
        const html = `
            <html lang="ko">
                <head>
                    <meta charset="UTF-8">
                    <title>${getters.file?.name ?? "log"}</title>
                    <style>${css}</style>
                </head>
                <body class="chats ${getters.style}">
                    ${chatMessages.join("")}
                </body>
            </html>
        `;
        const blob = new Blob([html], {type: "text/html"});
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = (getters.file?.name ?? "log").replace(/\.[^/.]+$/, "") + ".html";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    return (
        <footer className={styles.footer}>
            <div className={styles.info}>
                <p><FontAwesomeIcon icon={faCopyright}/> 2025-2026 <a href={"https://mrkb.kr"} target={"_blank"} rel={"noreferrer"}>MRKB</a></p>
                <p><a href={"https://creativecommons.org/licenses/by-nc-sa/2.0/kr/deed.ko"} target={"_blank"} rel={"noreferrer"}>CC BY-NC-SA 2.0 KR</a></p>
            </div>
            <div className={styles.controller}>
                <div className={styles.buttons}>
                    <button type={"button"} className={(isOptionOpened ? styles.active : "")}
                            onClick={() => setIsOptionOpened(!isOptionOpened)}>
                        <FontAwesomeIcon icon={faGear}/>
                        <span>설정</span>
                    </button>
                    {getters.chats && getters.chats.length > 0 && <>
                        <button type={"button"} onClick={exportHtml}>
                            <FontAwesomeIcon icon={faFileCode}/>
                            <span>HTML로 출력</span>
                        </button>
                        <button type={"button"} className={(isModalOpened ? styles.active : "")}
                                onClick={() => setIsModalOpened(!isModalOpened)}>
                            <FontAwesomeIcon icon={faFilePdf}/>
                            <span>PDF로 출력</span>
                        </button>
                        <button type={"button"} onClick={reset}>
                            <FontAwesomeIcon icon={faRotateLeft}/>
                            <span>초기화</span>
                        </button>
                    </>}
                </div>
            </div>
            <div className={styles.boxes}>
                {getters.chats && <ExportPdf
                    title={getters.file?.name ?? "log"}
                    style={getters.style}
                    isOpened={isModalOpened}
                    setIsPrinting={setIsPrinting}
                    triggerLoading={triggerLoading}
                />}
                <OptionsModal
                    getters={getters}
                    setters={setters}
                    isOpened={isOptionOpened}
                />
            </div>
        </footer>
    )
}