const Codex = () => {
    return (
        <>
            <div className="gpt">
                <div className="gpt_img">
                    {/* Rasm linkini shu yerga qo'ying */}
                    <img src="https://www.fusionsol.com/wp-content/uploads/sites/2/2026/02/Codex-app-for-macOS.jpg" alt="GitHub Codex" />
                    <div className="info">
                        <h1>Modul: GitHub Codex</h1>
                        <h1>Yaratuvchi: OpenAI & GitHub</h1>
                        <h1>Yaratilgan yili: 2021-yil avgust</h1>
                        <h1>Boshqaruvchi: Microsoft ekotizimi</h1>
                    </div>
                </div>
                <div className="gpt_desc">
                    <h1>Texnologiyasi: GPT-3 modelining dasturlash kodlari trillionlab satrlari bilan boyitilgan maxsus versiyasi.</h1>
                    <p>GitHub Codex — bu dasturchilar uchun maxsus ishlab chiqilgan, tabiiy tilni avtomatik ravishda dasturlash kodiga aylantirib beruvchi sun'iy intellekt tizimidir. Bugungi kunda mashhur GitHub Copilot vositasining asosi hisoblanadi. Codex o'ndan ortiq dasturlash tillarini, jumladan JavaScript, Python, TypeScript, C++ va HTML/CSS tillarini mukammal tushunadi. U oddiy odam tilida yozilgan buyruqlarni ("Menga tugma bosilganda fon rangini o'zgartiruvchi funksiya yozib ber") bir zumda tayyor kodga aylantiradi, loyihadagi xatolarni (bug) qidirib topadi va refaktorizatsiya jarayonini sezilarli darajada tezlashtiradi.</p>
                </div>
            </div>
        </>
    )
}

export default Codex