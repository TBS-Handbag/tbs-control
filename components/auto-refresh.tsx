'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

/** Tải lại dữ liệu server định kỳ (lệnh tự chuyển theo giờ); state form đang nhập không bị mất.
 *  Tab ẩn thì không gọi server (tiết kiệm invocation); hiện lại mà đã quá `ms` thì refresh ngay. */
export function AutoRefresh({ ms = 120000 }: { ms?: number }) {
    const router = useRouter();
    useEffect(() => {
        let last = Date.now();
        // chung một cửa cho interval và visibilitychange nên không gọi dày hơn `ms`; trừ 1s phòng timer bắn sớm làm lỡ cả chu kỳ
        const tick = () => {
            if (document.hidden || Date.now() - last < ms - 1000) return;
            last = Date.now();
            router.refresh();
        };
        const t = setInterval(tick, ms);
        document.addEventListener('visibilitychange', tick);
        return () => {
            clearInterval(t);
            document.removeEventListener('visibilitychange', tick);
        };
    }, [router, ms]);
    return null;
}
