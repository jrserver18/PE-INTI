import React, { useState } from "react";
import "./PagoBCP.css";

export default function PagoBCP({ total, onClose }) {
  const [card, setCard] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    
    alert("✅ ¡Gracias por tu compra! Tu pedido está en proceso.");

    onClose();

    setCard("");
    setExpiry("");
    setCvv("");
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Método de Pago - BCP</h3>
        
        <div className="resumen">
          <h4>Resumen del Pedido</h4>
          <p>Subtotal: <b>S/{total.toFixed(2)}</b></p>
          <p>Envío: <b>Gratis</b></p>
          <hr />
          <p className="total"><b>Total: S/{total.toFixed(2)}</b></p>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Número de tarjeta"
            value={card}
            onChange={(e) => setCard(e.target.value)}
            required
            maxLength={16}
            autoComplete="off"
          />
          <input
            type="text"
            placeholder="Fecha de vencimiento (MM/AA)"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            required
            maxLength={5}
            autoComplete="off"
          />
          <input
            type="password"
            placeholder="CVV"
            value={cvv}
            onChange={(e) => setCvv(e.target.value)}
            required
            maxLength={3}
            autoComplete="off"
          />
          <button type="submit" className="btn">Pagar</button>
        </form>
        <button onClick={onClose} className="btn-cancel">Cancelar</button>
      </div>
    </div>
  );
}