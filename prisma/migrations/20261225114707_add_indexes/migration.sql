-- CreateIndex
CREATE INDEX "Customer_areaId_idx" ON "Customer"("areaId");

-- CreateIndex
CREATE INDEX "Payment_shipmentId_idx" ON "Payment"("shipmentId");

-- CreateIndex
CREATE INDEX "Payment_paidAt_idx" ON "Payment"("paidAt");

-- CreateIndex
CREATE INDEX "Shipment_status_idx" ON "Shipment"("status");

-- CreateIndex
CREATE INDEX "Shipment_createdAt_idx" ON "Shipment"("createdAt");

-- CreateIndex
CREATE INDEX "Shipment_customerId_idx" ON "Shipment"("customerId");

-- CreateIndex
CREATE INDEX "Shipment_areaId_idx" ON "Shipment"("areaId");

-- CreateIndex
CREATE INDEX "StatusHistory_shipmentId_idx" ON "StatusHistory"("shipmentId");
