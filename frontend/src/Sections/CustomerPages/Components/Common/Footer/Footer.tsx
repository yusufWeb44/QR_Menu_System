import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { BranchesAPI } from "../../../../../api/branchesAPI";
import "./Footer.css";

export default function Fotter() {
  const { branchId } = useParams();
  const [branchInfo, setBranchInfo] = useState<any>(null);
  const year = new Date().getFullYear();

  useEffect(() => {
    async function fetchBranch() {
      try {
        const res = await BranchesAPI.getById(Number(branchId));
        setBranchInfo(res.data);
      } catch (err) {
        console.log("Footer branch load error:", err);
      }
    }

    if (branchId) fetchBranch();
  }, [branchId]);

  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-info">
          <p><strong>📍 العنوان:</strong> {branchInfo?.branch_address || "غير متوفر"}</p>
          <p><strong>📞 الهاتف:</strong> {branchInfo?.branch_phone || "غير متوفر"}</p>
          <p><strong>🕒 ساعات العمل:</strong> {branchInfo?.branch_work_days || "غير متوفر"}</p>
        </div>

        <hr className="footer-divider" />

        <p className="footer-copy">
          جميع الحقوق محفوظة © VECTECH {year}
        </p>
      </div>
    </footer>
  );
}