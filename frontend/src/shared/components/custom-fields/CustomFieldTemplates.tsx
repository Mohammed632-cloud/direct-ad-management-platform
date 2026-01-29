/**
 * Custom Field Templates - Admin page for managing global templates
 */

import { useState, useEffect } from 'react';
import type { CustomFieldConfig, CustomFieldDefinition } from '@/shared/types/customFields';
import { customFieldService } from '@/shared/services/custom-fields/customFieldService';
import { CustomFieldEditor } from './CustomFieldEditor';
import { CustomFieldConfig as CustomFieldConfigComponent } from './CustomFieldConfig';

export const CustomFieldTemplates = () => {
  const [templates, setTemplates] = useState<CustomFieldConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTemplate, setSelectedTemplate] = useState<CustomFieldConfig | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isCreatingTemplate, setIsCreatingTemplate] = useState(false);
  const [newTemplateName, setNewTemplateName] = useState('');
  const [newTemplateDescription, setNewTemplateDescription] = useState('');

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    try {
      setLoading(true);
      const allTemplates = await customFieldService.getGlobalTemplates();
      setTemplates(allTemplates);
    } catch (error) {
      console.error('Failed to load templates:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTemplate = async () => {
    if (!newTemplateName.trim()) {
      alert('Please enter a template name');
      return;
    }

    try {
      await customFieldService.createTemplate(
        newTemplateName,
        newTemplateDescription,
        'task',
        []
      );
      await loadTemplates();
      setIsCreatingTemplate(false);
      setNewTemplateName('');
      setNewTemplateDescription('');
    } catch (error) {
      console.error('Failed to create template:', error);
      alert('Failed to create template. Please try again.');
    }
  };

  const handleAddFieldToTemplate = (template: CustomFieldConfig) => {
    setSelectedTemplate(template);
    setIsEditorOpen(true);
  };

  const handleSaveField = async (fieldData: Omit<CustomFieldDefinition, 'id' | 'createdAt' | 'updatedAt' | 'isActive'>) => {
    if (!selectedTemplate) return;

    try {
      await customFieldService.createField(selectedTemplate.id, fieldData);
      await loadTemplates();
      setIsEditorOpen(false);
      setSelectedTemplate(null);
    } catch (error) {
      console.error('Failed to add field to template:', error);
      alert('Failed to add field. Please try again.');
    }
  };

  const handleFieldsChange = async (templateId: string, fields: CustomFieldDefinition[]) => {
    try {
      await customFieldService.updateConfig(templateId, { fields });
      await loadTemplates();
    } catch (error) {
      console.error('Failed to update template fields:', error);
    }
  };

  const handleDeleteTemplate = async (templateId: string, templateName: string) => {
    if (!confirm(`Are you sure you want to delete the template "${templateName}"?`)) {
      return;
    }

    try {
      await customFieldService.updateConfig(templateId, { isActive: false });
      await loadTemplates();
    } catch (error) {
      console.error('Failed to delete template:', error);
      alert('Failed to delete template. Please try again.');
    }
  };

  if (loading) {
    return (
      <div style={{ padding: 'var(--space-6)', textAlign: 'center' }}>
        <div style={{ fontSize: 'var(--text-base)', color: 'var(--color-gray-600)' }}>
          Loading templates...
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: 'var(--space-6)', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <h1 style={{
          fontSize: 'var(--text-2xl)',
          fontWeight: 'var(--font-bold)',
          color: 'var(--color-gray-900)',
          marginBottom: 'var(--space-2)',
        }}>
          Custom Field Templates
        </h1>
        <p style={{
          fontSize: 'var(--text-sm)',
          color: 'var(--color-gray-600)',
        }}>
          Create and manage reusable custom field templates that can be applied to projects
        </p>
      </div>

      {/* Create Template Section */}
      {isCreatingTemplate ? (
        <div style={{
          padding: 'var(--space-6)',
          backgroundColor: 'var(--color-white)',
          border: '1px solid var(--color-gray-200)',
          borderRadius: 'var(--radius-lg)',
          marginBottom: 'var(--space-6)',
        }}>
          <h2 style={{
            fontSize: 'var(--text-lg)',
            fontWeight: 'var(--font-semibold)',
            color: 'var(--color-gray-900)',
            marginBottom: 'var(--space-4)',
          }}>
            Create New Template
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div>
              <label style={{
                display: 'block',
                fontSize: 'var(--text-sm)',
                fontWeight: 'var(--font-medium)',
                color: 'var(--label-color)',
                marginBottom: 'var(--space-2)',
              }}>
                Template Name *
              </label>
              <input
                type="text"
                value={newTemplateName}
                onChange={(e) => setNewTemplateName(e.target.value)}
                placeholder="e.g., Development Tasks"
                style={{
                  width: '100%',
                  height: 'var(--form-field-height-regular)',
                  padding: '0 var(--space-3)',
                  fontSize: 'var(--text-sm)',
                  border: '1px solid var(--form-field-border)',
                  borderRadius: 'var(--radius-md)',
                }}
              />
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: 'var(--text-sm)',
                fontWeight: 'var(--font-medium)',
                color: 'var(--label-color)',
                marginBottom: 'var(--space-2)',
              }}>
                Description
              </label>
              <textarea
                value={newTemplateDescription}
                onChange={(e) => setNewTemplateDescription(e.target.value)}
                placeholder="Describe what this template is for..."
                rows={3}
                style={{
                  width: '100%',
                  padding: 'var(--space-3)',
                  fontSize: 'var(--text-sm)',
                  border: '1px solid var(--form-field-border)',
                  borderRadius: 'var(--radius-md)',
                  resize: 'vertical',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'flex-end' }}>
              <button
                onClick={() => {
                  setIsCreatingTemplate(false);
                  setNewTemplateName('');
                  setNewTemplateDescription('');
                }}
                style={{
                  padding: 'var(--space-2) var(--space-4)',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 'var(--font-medium)',
                  color: 'var(--color-gray-700)',
                  backgroundColor: 'var(--color-white)',
                  border: '1px solid var(--color-gray-300)',
                  borderRadius: 'var(--radius-md)',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleCreateTemplate}
                style={{
                  padding: 'var(--space-2) var(--space-4)',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 'var(--font-medium)',
                  color: 'var(--color-white)',
                  backgroundColor: 'var(--color-ocean-600)',
                  border: 'none',
                  borderRadius: 'var(--radius-md)',
                  cursor: 'pointer',
                }}
              >
                Create Template
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ marginBottom: 'var(--space-6)' }}>
          <button
            onClick={() => setIsCreatingTemplate(true)}
            style={{
              padding: 'var(--space-3) var(--space-4)',
              fontSize: 'var(--text-sm)',
              fontWeight: 'var(--font-medium)',
              color: 'var(--color-white)',
              backgroundColor: 'var(--color-ocean-600)',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
            }}
          >
            + Create New Template
          </button>
        </div>
      )}

      {/* Templates List */}
      {templates.length === 0 ? (
        <div style={{
          padding: 'var(--space-8)',
          textAlign: 'center',
          backgroundColor: 'var(--color-gray-50)',
          borderRadius: 'var(--radius-lg)',
        }}>
          <div style={{
            fontSize: 'var(--text-base)',
            color: 'var(--color-gray-600)',
            marginBottom: 'var(--space-3)',
          }}>
            No templates created yet
          </div>
          <button
            onClick={() => setIsCreatingTemplate(true)}
            style={{
              padding: 'var(--space-2) var(--space-4)',
              fontSize: 'var(--text-sm)',
              fontWeight: 'var(--font-medium)',
              color: 'var(--color-white)',
              backgroundColor: 'var(--color-ocean-600)',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
            }}
          >
            Create Your First Template
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {templates.map((template) => (
            <div
              key={template.id}
              style={{
                padding: 'var(--space-6)',
                backgroundColor: 'var(--color-white)',
                border: '1px solid var(--color-gray-200)',
                borderRadius: 'var(--radius-lg)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 'var(--space-4)' }}>
                <div>
                  <h3 style={{
                    fontSize: 'var(--text-lg)',
                    fontWeight: 'var(--font-semibold)',
                    color: 'var(--color-gray-900)',
                    marginBottom: 'var(--space-1)',
                  }}>
                    {template.customerName}
                  </h3>
                  {template.description && (
                    <p style={{
                      fontSize: 'var(--text-sm)',
                      color: 'var(--color-gray-600)',
                      marginBottom: 'var(--space-2)',
                    }}>
                      {template.description}
                    </p>
                  )}
                  <div style={{
                    fontSize: 'var(--text-xs)',
                    color: 'var(--color-gray-500)',
                  }}>
                    {template.fields.length} field{template.fields.length !== 1 ? 's' : ''}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                  <button
                    onClick={() => handleAddFieldToTemplate(template)}
                    style={{
                      padding: 'var(--space-2) var(--space-3)',
                      fontSize: 'var(--text-sm)',
                      fontWeight: 'var(--font-medium)',
                      color: 'var(--color-ocean-600)',
                      backgroundColor: 'var(--color-white)',
                      border: '1px solid var(--color-ocean-600)',
                      borderRadius: 'var(--radius-md)',
                      cursor: 'pointer',
                    }}
                  >
                    + Add Field
                  </button>
                  <button
                    onClick={() => handleDeleteTemplate(template.id, template.customerName || 'Unnamed Template')}
                    style={{
                      padding: 'var(--space-2) var(--space-3)',
                      fontSize: 'var(--text-sm)',
                      fontWeight: 'var(--font-medium)',
                      color: 'var(--color-red-600)',
                      backgroundColor: 'var(--color-white)',
                      border: '1px solid var(--color-red-300)',
                      borderRadius: 'var(--radius-md)',
                      cursor: 'pointer',
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>

              {template.fields.length > 0 && (
                <CustomFieldConfigComponent
                  configId={template.id}
                  fields={template.fields}
                  onFieldsChange={(fields) => handleFieldsChange(template.id, fields)}
                />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Field Editor Modal */}
      {selectedTemplate && (
        <CustomFieldEditor
          isOpen={isEditorOpen}
          onClose={() => {
            setIsEditorOpen(false);
            setSelectedTemplate(null);
          }}
          onSave={handleSaveField}
        />
      )}
    </div>
  );
};

