export default function Home() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🐝</span>
              <span className="text-xl font-semibold text-caramel">Beefriendz</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-caramel hover:text-honey transition-colors">ฟีเจอร์</a>
              <a href="#how-it-works" className="text-caramel hover:text-honey transition-colors">วิธีใช้งาน</a>
              <a href="#contact" className="text-caramel hover:text-honey transition-colors">ติดต่อ</a>
            </div>
            <button className="bg-honey text-caramel px-6 py-2 rounded-full font-medium hover:bg-fadehoney transition-colors">
              เริ่มต้นใช้งาน
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-block bg-fadehoney text-caramel px-4 py-2 rounded-full text-sm font-medium mb-6">
                🎉 Line Official Chatbot
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-caramel leading-tight mb-6">
                ทำงานเป็นทีม<br />
                <span className="text-honey">ง่ายขึ้นกว่าเดิม</span>
              </h1>
              <p className="text-lg sm:text-xl text-caramel/70 mb-8 max-w-xl mx-auto lg:mx-0">
                Beefriendz คือ Line Official Chatbot ที่จะช่วยให้การทำงานเป็นกลุ่มของคุณมีประสิทธิภาพมากขึ้น จัดการงาน ติดตามความคืบหน้า และสื่อสารกับทีมได้อย่างราบรื่น
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="bg-honey text-caramel px-8 py-4 rounded-full font-semibold text-lg hover:bg-caramel hover:text-card transition-colors shadow-lg">
                  เพิ่มเพื่อนเลย 🐝
                </button>
                <button className="border-2 border-caramel text-caramel px-8 py-4 rounded-full font-semibold text-lg hover:bg-caramel hover:text-card transition-colors">
                  ดูวิดีโอแนะนำ ▶
                </button>
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="relative">
                <div className="w-72 h-72 sm:w-96 sm:h-96 bg-honey rounded-full flex items-center justify-center shadow-2xl">
                  <span className="text-[150px] sm:text-[200px]">🐝</span>
                </div>
                <div className="absolute -top-4 -right-4 bg-card p-4 rounded-2xl shadow-lg animate-bounce">
                  <span className="text-4xl">💬</span>
                </div>
                <div className="absolute -bottom-4 -left-4 bg-card p-4 rounded-2xl shadow-lg animate-pulse">
                  <span className="text-4xl">👥</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-caramel mb-4">ฟีเจอร์เด่น</h2>
            <p className="text-caramel/70 text-lg max-w-2xl mx-auto">
              Beefriendz มาพร้อมกับฟีเจอร์ที่จะช่วยให้การทำงานเป็นทีมของคุณง่ายและสนุกมากขึ้น
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-cream p-8 rounded-3xl hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-honey rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">📋</span>
              </div>
              <h3 className="text-xl font-semibold text-caramel mb-3">จัดการงาน</h3>
              <p className="text-caramel/70">
                สร้าง มอบหมาย และติดตามงานได้ง่ายๆ ผ่านการแชท ไม่ต้องเสียเวลาเปิดแอพอื่น
              </p>
            </div>
            {/* Feature 2 */}
            <div className="bg-cream p-8 rounded-3xl hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-honey rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">🔔</span>
              </div>
              <h3 className="text-xl font-semibold text-caramel mb-3">แจ้งเตือนอัตโนมัติ</h3>
              <p className="text-caramel/70">
                ไม่พลาดทุกเดดไลน์ด้วยระบบแจ้งเตือนอัจฉริยะที่จะเตือนคุณก่อนงานจะครบกำหนด
              </p>
            </div>
            {/* Feature 3 */}
            <div className="bg-cream p-8 rounded-3xl hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-honey rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">📊</span>
              </div>
              <h3 className="text-xl font-semibold text-caramel mb-3">สรุปความคืบหน้า</h3>
              <p className="text-caramel/70">
                ดูภาพรวมของโปรเจกต์ได้ทันที รู้ว่าใครทำอะไร งานไหนเสร็จแล้ว งานไหนยังค้าง
              </p>
            </div>
            {/* Feature 4 */}
            <div className="bg-cream p-8 rounded-3xl hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-honey rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">👥</span>
              </div>
              <h3 className="text-xl font-semibold text-caramel mb-3">จัดการทีม</h3>
              <p className="text-caramel/70">
                เพิ่มสมาชิก แบ่งบทบาท และจัดกลุ่มย่อยได้ตามต้องการ เหมาะกับทุกขนาดทีม
              </p>
            </div>
            {/* Feature 5 */}
            <div className="bg-cream p-8 rounded-3xl hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-honey rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">💬</span>
              </div>
              <h3 className="text-xl font-semibold text-caramel mb-3">แชทกลุ่มอัจฉริยะ</h3>
              <p className="text-caramel/70">
                สื่อสารกับทีมได้อย่างมีประสิทธิภาพ พร้อมฟีเจอร์ค้นหาและจัดหมวดหมู่ข้อความ
              </p>
            </div>
            {/* Feature 6 */}
            <div className="bg-cream p-8 rounded-3xl hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-honey rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">🔒</span>
              </div>
              <h3 className="text-xl font-semibold text-caramel mb-3">ปลอดภัยสูง</h3>
              <p className="text-caramel/70">
                ข้อมูลของคุณปลอดภัยด้วยระบบเข้ารหัสมาตรฐาน ไม่ต้องกังวลเรื่องความเป็นส่วนตัว
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-fadehoney">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-caramel mb-4">วิธีใช้งาน</h2>
            <p className="text-caramel/70 text-lg max-w-2xl mx-auto">
              เริ่มต้นใช้งาน Beefriendz ได้ง่ายๆ เพียง 3 ขั้นตอน
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-20 h-20 bg-honey rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold text-caramel">
                1
              </div>
              <h3 className="text-xl font-semibold text-caramel mb-3">เพิ่มเพื่อน</h3>
              <p className="text-caramel/70">
                สแกน QR Code หรือค้นหา @Beefriendz ใน Line เพื่อเพิ่มเป็นเพื่อน
              </p>
            </div>
            {/* Step 2 */}
            <div className="text-center">
              <div className="w-20 h-20 bg-honey rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold text-caramel">
                2
              </div>
              <h3 className="text-xl font-semibold text-caramel mb-3">สร้างทีม</h3>
              <p className="text-caramel/70">
                สร้างทีมใหม่และเชิญเพื่อนร่วมทีมเข้ามาทำงานด้วยกัน
              </p>
            </div>
            {/* Step 3 */}
            <div className="text-center">
              <div className="w-20 h-20 bg-honey rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold text-caramel">
                3
              </div>
              <h3 className="text-xl font-semibold text-caramel mb-3">เริ่มทำงาน</h3>
              <p className="text-caramel/70">
                เริ่มสร้างงาน มอบหมาย และติดตามความคืบหน้าได้ทันที
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-caramel">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl sm:text-5xl font-bold text-honey mb-2">1,000+</div>
              <p className="text-fadehoney">ผู้ใช้งาน</p>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-bold text-honey mb-2">500+</div>
              <p className="text-fadehoney">ทีม</p>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-bold text-honey mb-2">10,000+</div>
              <p className="text-fadehoney">งานที่สำเร็จ</p>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-bold text-honey mb-2">99%</div>
              <p className="text-fadehoney">ความพึงพอใจ</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-cream">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-caramel mb-6">
            พร้อมที่จะทำงานเป็นทีมอย่างมีประสิทธิภาพหรือยัง?
          </h2>
          <p className="text-caramel/70 text-lg mb-8 max-w-2xl mx-auto">
            เริ่มต้นใช้งาน Beefriendz วันนี้ ฟรี! ไม่มีค่าใช้จ่าย ไม่ต้องใส่บัตรเครดิต
          </p>
          <button className="bg-honey text-caramel px-10 py-5 rounded-full font-semibold text-xl hover:bg-caramel hover:text-card transition-colors shadow-xl">
            เพิ่มเพื่อน Beefriendz เลย 🐝
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-caramel mb-6">ติดต่อเรา</h2>
              <p className="text-caramel/70 mb-8">
                มีคำถามหรือข้อเสนอแนะ? เรายินดีรับฟังทุกความคิดเห็น
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-fadehoney rounded-full flex items-center justify-center">
                    <span className="text-xl">📧</span>
                  </div>
                  <div>
                    <p className="text-caramel font-medium">อีเมล</p>
                    <p className="text-caramel/70">contact@Beefriendz.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-fadehoney rounded-full flex items-center justify-center">
                    <span className="text-xl">💬</span>
                  </div>
                  <div>
                    <p className="text-caramel font-medium">Line</p>
                    <p className="text-caramel/70">@Beefriendz</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-cream p-8 rounded-3xl">
              <h3 className="text-xl font-semibold text-caramel mb-6">ส่งข้อความถึงเรา</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-caramel mb-2">ชื่อ</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border-2 border-fadehoney focus:border-honey outline-none transition-colors bg-card"
                    placeholder="กรอกชื่อของคุณ"
                  />
                </div>
                <div>
                  <label className="block text-caramel mb-2">อีเมล</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 rounded-xl border-2 border-fadehoney focus:border-honey outline-none transition-colors bg-card"
                    placeholder="กรอกอีเมลของคุณ"
                  />
                </div>
                <div>
                  <label className="block text-caramel mb-2">ข้อความ</label>
                  <textarea 
                    className="w-full px-4 py-3 rounded-xl border-2 border-fadehoney focus:border-honey outline-none transition-colors bg-card h-32 resize-none"
                    placeholder="กรอกข้อความของคุณ"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-honey text-caramel py-4 rounded-xl font-semibold hover:bg-caramel hover:text-card transition-colors"
                >
                  ส่งข้อความ
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-caramel">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🐝</span>
              <span className="text-xl font-semibold text-honey">Beefriendz</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="text-fadehoney hover:text-honey transition-colors">นโยบายความเป็นส่วนตัว</a>
              <a href="#" className="text-fadehoney hover:text-honey transition-colors">เงื่อนไขการใช้งาน</a>
            </div>
            <p className="text-fadehoney/70 text-sm">
              © 2026 Beefriendz. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
