export default function Footer(){
    return(
        <>
            <footer className="footer">
                <div className="footer-container">
                    <div className="footer-section">
                        <h3 className="footer-title">N11clone</h3>
                        <span className="footer-link">Hakkımızda</span>
                        <span className="footer-link">Kariyer</span>
                        <span className="footer-link">İletişim</span>
                    </div>
                    <div className="footer-section">
                        <h3 className="footer-title">Kategoriler</h3>
                        <span className="footer-link">Telefon</span>
                        <span className="footer-link">Aksesuar</span>
                        <span className="footer-link">Bilgisayar</span>
                    </div>
                    <div className="footer-section">
                        <h3 className="footer-title">Müşteri Hizmetleri</h3>
                        <span className="footer-link">Yardım Merkezi</span>
                        <span className="footer-link">Sipariş Takibi</span>
                        <span className="footer-link">İade ve Değişim</span>
                    </div>
                    <div className="footer-section">
                        <h3 className="footer-title">Güvenli Alışveris</h3>
                        <p className="text-xs text-gray-500">
                            %100 güvenli ödeme altyapısı ile kart bilgileriniz korunmaktadır.
                        </p>
                    </div>
                    <div className="footer-bottom">
                        <p>@2026 Muhammet Görkem İSKEÇELİ - Tüm Hakları Saklıdır.</p>
                    </div>
                </div>
            </footer>
        </>
    )
}