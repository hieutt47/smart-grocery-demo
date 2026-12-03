import {Link} from 'react-router-dom';
import {ArrowLeft, Clock3, Database, LockKeyhole, Mail, ShieldCheck, Trash2} from 'lucide-react';
import {PageTitle} from '../components';

export function Privacy() {
  return (
    <div className="about-page privacy-page">
      <Link className="back-link" to="/about">
        <ArrowLeft size={17} />
        <span>Quay lại Về Bữa Nhà</span>
      </Link>

      <PageTitle
        eyebrow="Quyền riêng tư · vn.buanha.app"
        title="Chính sách bảo mật Bữa Nhà"
        description="Cập nhật lần cuối: 03/12/2026 · Minh bạch dữ liệu, không thu thập thông tin cá nhân nhạy cảm."
      />

      <section className="form-section">
        <div className="about-facts-grid">
          <div className="about-fact-card">
            <span className="about-fact-icon">
              <Database size={20} />
            </span>
            <div className="about-fact-copy">
              <strong>1. Dữ liệu lưu trực tiếp trên thiết bị</strong>
              <p className="small muted">
                Danh sách món đã lưu, hồ sơ khẩu vị cá nhân và tủ gia vị sẵn có được lưu cục bộ trong bộ nhớ thiết bị của bạn (<code>localStorage</code>) để app mở nhanh mà không cần tài khoản.
              </p>
            </div>
          </div>

          <div className="about-fact-card">
            <span className="about-fact-icon">
              <Clock3 size={20} />
            </span>
            <div className="about-fact-copy">
              <strong>2. Phiên tạm cho Trợ lý AI (tối đa 24 giờ)</strong>
              <p className="small muted">
                Khi bạn hỏi Trợ lý AI gợi ý món ăn, hệ thống tạo một mã phiên ngẫu nhiên tạm thời để duy trì mạch hội thoại. Nội dung phiên tự động hết hạn sau 24 giờ.
              </p>
            </div>
          </div>

          <div className="about-fact-card">
            <span className="about-fact-icon">
              <LockKeyhole size={20} />
            </span>
            <div className="about-fact-copy">
              <strong>3. Không thu thập dữ liệu định danh cá nhân</strong>
              <p className="small muted">
                Bữa Nhà không yêu cầu đăng nhập và không thu thập họ tên thật, số điện thoại, email, vị trí GPS, danh bạ hay thông tin thẻ/thanh toán.
              </p>
            </div>
          </div>

          <div className="about-fact-card">
            <span className="about-fact-icon">
              <Trash2 size={20} />
            </span>
            <div className="about-fact-copy">
              <strong>4. Toàn quyền xóa dữ liệu bất kỳ lúc nào</strong>
              <p className="small muted">
                Bạn có thể xóa sạch lịch sử trò chuyện và danh sách đã lưu chỉ với một chạm tại mục Quản lý dữ liệu phiên trên trang{' '}
                <Link to="/about" className="text-link inline-policy-link">
                  Về Bữa Nhà
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="form-section">
        <div className="section-heading compact">
          <div className="flex-row items-center gap-2">
            <ShieldCheck size={20} className="text-emerald" />
            <h2>Liên hệ &amp; Hỗ trợ</h2>
          </div>
        </div>
        <p className="muted small">
          Mọi thắc mắc về quyền riêng tư hoặc yêu cầu hỗ trợ liên quan đến ứng dụng <strong>Bữa Nhà</strong> (<code>vn.buanha.app</code>), vui lòng liên hệ nhóm phát triển qua email:
        </p>
        <p className="mt-2 small">
          <span className="flex-row items-center gap-2">
            <Mail size={16} className="text-emerald" />
            <strong>support@buanha.vn</strong>
          </span>
        </p>
      </section>
    </div>
  );
}
