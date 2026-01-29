/**
 * QRCodeGenerator Component
 * Generates and displays QR codes for event tickets
 * Supports download and print functionality
 */

import React, { useEffect, useState } from 'react';
import { Button } from './button';
import { Card } from './card';
import { Spinner } from './Spinner';
import { qrCodeService, QRCodeData } from '@/shared/services/qrCodeService';
import { Download, Printer, CheckCircle, AlertCircle } from 'lucide-react';

export interface QRCodeGeneratorProps {
  ticketData: QRCodeData;
  size?: number;
  showTicketInfo?: boolean;
  showActions?: boolean;
  onGenerated?: (qrCode: string) => void;
  className?: string;
}

export const QRCodeGenerator: React.FC<QRCodeGeneratorProps> = ({
  ticketData,
  size = 200,
  showTicketInfo = true,
  showActions = true,
  onGenerated,
  className = '',
}) => {
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [qrCodeDataURL, setQrCodeDataURL] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    generateQRCode();
  }, [ticketData]);

  const generateQRCode = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      // Generate QR code string
      const code = await qrCodeService.generateQRCode(ticketData);
      setQrCode(code);

      // Generate QR code as data URL for display
      const dataURL = await qrCodeService.generateQRCodeDataURL(ticketData);
      setQrCodeDataURL(dataURL);

      if (onGenerated) {
        onGenerated(code);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate QR code';
      setError(errorMessage);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!qrCodeDataURL) return;

    const link = document.createElement('a');
    link.href = qrCodeDataURL;
    link.download = `ticket-${ticketData.ticketId}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    if (!qrCodeDataURL) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Print Ticket - ${ticketData.ticketId}</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              padding: 20px;
            }
            .ticket-container {
              border: 2px solid #000;
              padding: 30px;
              max-width: 400px;
              text-align: center;
            }
            .qr-code {
              margin: 20px 0;
            }
            .ticket-info {
              margin-top: 20px;
              text-align: left;
            }
            .ticket-info p {
              margin: 5px 0;
            }
            @media print {
              body {
                margin: 0;
              }
            }
          </style>
        </head>
        <body>
          <div class="ticket-container">
            <h1>Event Ticket</h1>
            <div class="qr-code">
              <img src="${qrCodeDataURL}" alt="QR Code" style="width: ${size}px; height: ${size}px;" />
            </div>
            <div class="ticket-info">
              <p><strong>Ticket ID:</strong> ${ticketData.ticketId}</p>
              <p><strong>Event ID:</strong> ${ticketData.eventId}</p>
              <p><strong>Attendee:</strong> ${ticketData.attendeeEmail}</p>
              <p><strong>Issued:</strong> ${new Date(ticketData.issuedAt).toLocaleDateString()}</p>
              ${ticketData.expiresAt ? `<p><strong>Expires:</strong> ${new Date(ticketData.expiresAt).toLocaleDateString()}</p>` : ''}
            </div>
          </div>
          <script>
            window.onload = function() {
              window.print();
              window.onafterprint = function() {
                window.close();
              };
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  if (isGenerating) {
    return (
      <Card className={`p-6 flex flex-col items-center justify-center ${className}`}>
        <Spinner className="h-8 w-8 text-ocean-600 mb-3" />
        <p className="text-sm text-gray-600">Generating QR code...</p>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className={`p-6 ${className}`}>
        <div className="flex items-start space-x-3">
          <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-900">Error Generating QR Code</p>
            <p className="text-sm text-red-700 mt-1">{error}</p>
            <Button
              variant="outline"
              size="sm"
              onClick={generateQRCode}
              className="mt-3"
            >
              Try Again
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className={`p-6 ${className}`}>
      <div className="flex flex-col items-center space-y-4">
        {/* QR Code Display */}
        <div className="relative">
          <div
            className="bg-white p-4 rounded-lg border-2 border-gray-200"
            style={{ width: size + 32, height: size + 32 }}
          >
            {qrCodeDataURL && (
              <img
                src={qrCodeDataURL}
                alt="QR Code"
                className="w-full h-full"
                style={{ width: size, height: size }}
              />
            )}
          </div>
          <div className="absolute -top-2 -right-2 bg-green-100 rounded-full p-1">
            <CheckCircle className="h-5 w-5 text-green-600" />
          </div>
        </div>

        {/* Ticket Information */}
        {showTicketInfo && (
          <div className="w-full space-y-2 pt-2 border-t">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Ticket ID:</span>
              <span className="font-medium text-gray-900">{ticketData.ticketId}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Event ID:</span>
              <span className="font-medium text-gray-900">{ticketData.eventId}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Attendee:</span>
              <span className="font-medium text-gray-900 truncate ml-2">
                {ticketData.attendeeEmail}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Issued:</span>
              <span className="font-medium text-gray-900">
                {new Date(ticketData.issuedAt).toLocaleDateString()}
              </span>
            </div>
            {ticketData.expiresAt && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Expires:</span>
                <span className="font-medium text-gray-900">
                  {new Date(ticketData.expiresAt).toLocaleDateString()}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Action Buttons */}
        {showActions && (
          <div className="flex space-x-3 w-full pt-2">
            <Button
              variant="outline"
              onClick={handleDownload}
              className="flex-1"
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            <Button
              variant="outline"
              onClick={handlePrint}
              className="flex-1"
            >
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
          </div>
        )}

        {/* QR Code String (for debugging/testing) */}
        {qrCode && process.env.NODE_ENV === 'development' && (
          <details className="w-full">
            <summary className="text-xs text-gray-500 cursor-pointer hover:text-gray-700">
              Show QR Code Data
            </summary>
            <div className="mt-2 p-2 bg-gray-50 rounded border border-gray-200">
              <code className="text-xs text-gray-700 break-all">{qrCode}</code>
            </div>
          </details>
        )}
      </div>
    </Card>
  );
};

/**
 * QRCodeScanner Component
 * Companion component for scanning and validating QR codes
 */
export interface QRCodeScannerProps {
  onScan: (qrCode: string) => void;
  onValidated?: (result: any) => void;
  className?: string;
}

export const QRCodeScanner: React.FC<QRCodeScannerProps> = ({
  onScan,
  onValidated,
  className = '',
}) => {
  const [manualCode, setManualCode] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const [validationResult, setValidationResult] = useState<any>(null);

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualCode.trim()) return;

    setIsValidating(true);
    setValidationResult(null);

    try {
      const result = await qrCodeService.validateQRCode(manualCode);
      setValidationResult(result);
      onScan(manualCode);
      if (onValidated) {
        onValidated(result);
      }
      if (result.valid) {
        setManualCode('');
      }
    } catch (err) {
      setValidationResult({
        valid: false,
        error: err instanceof Error ? err.message : 'Validation failed',
      });
    } finally {
      setIsValidating(false);
    }
  };

  return (
    <Card className={`p-6 ${className}`}>
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Scan Ticket</h3>

        {/* Manual Entry Form */}
        <form onSubmit={handleManualSubmit} className="space-y-3">
          <div className="space-y-1">
            <label className="text-sm font-medium text-ocean-600">
              Enter Ticket Code
            </label>
            <input
              type="text"
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value)}
              placeholder="QR_..."
              disabled={isValidating}
              className="w-full h-10 px-3 text-sm border border-gray-300 rounded-md focus:border-ocean-500 focus:outline-none"
            />
          </div>
          <Button
            type="submit"
            disabled={isValidating || !manualCode.trim()}
            className="w-full bg-ocean-600 hover:bg-ocean-700"
          >
            {isValidating ? (
              <>
                <Spinner className="mr-2 h-4 w-4" />
                Validating...
              </>
            ) : (
              'Validate Ticket'
            )}
          </Button>
        </form>

        {/* Validation Result */}
        {validationResult && (
          <div
            className={`p-4 rounded-lg border-2 ${
              validationResult.valid
                ? 'bg-green-50 border-green-200'
                : 'bg-red-50 border-red-200'
            }`}
          >
            <div className="flex items-start space-x-3">
              {validationResult.valid ? (
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              ) : (
                <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
              )}
              <div className="flex-1">
                <p
                  className={`text-sm font-medium ${
                    validationResult.valid ? 'text-green-900' : 'text-red-900'
                  }`}
                >
                  {validationResult.valid ? 'Valid Ticket' : 'Invalid Ticket'}
                </p>
                {validationResult.error && (
                  <p className="text-sm text-red-700 mt-1">{validationResult.error}</p>
                )}
                {validationResult.valid && (
                  <div className="mt-2 space-y-1 text-xs text-gray-700">
                    <p>Ticket ID: {validationResult.ticketId}</p>
                    <p>Event ID: {validationResult.eventId}</p>
                    <p>Attendee: {validationResult.attendeeEmail}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};
