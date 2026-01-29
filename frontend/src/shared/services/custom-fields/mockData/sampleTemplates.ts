/**
 * Sample Custom Field Templates
 * Pre-configured templates for common use cases
 */

import type { CustomFieldConfig } from '../../../types/customFields';

export const getSampleTemplates = (): CustomFieldConfig[] => {
  const now = new Date().toISOString();

  return [
    // Template 1: Development Tasks
    {
      id: 'template-dev-tasks',
      entityType: 'task',
      isTemplate: true,
      name: 'Development Tasks',
      description: 'Standard fields for software development tasks',
      fields: [
        {
          id: 'field-customer-impact',
          name: 'customerImpact',
          label: 'Customer Impact',
          type: 'select',
          required: false,
          description: 'How does this affect customers?',
          options: [
            { value: 'critical', label: 'Critical', color: 'var(--color-red-500)' },
            { value: 'high', label: 'High', color: 'var(--color-orange-500)' },
            { value: 'medium', label: 'Medium', color: 'var(--color-yellow-500)' },
            { value: 'low', label: 'Low', color: 'var(--color-green-500)' },
            { value: 'none', label: 'None', color: 'var(--color-gray-500)' },
          ],
          defaultValue: 'none',
          isActive: true,
          createdAt: now,
          updatedAt: now,
        },
        {
          id: 'field-external-link',
          name: 'externalLink',
          label: 'External Reference',
          type: 'url',
          required: false,
          description: 'Link to external documentation or ticket',
          placeholder: 'https://example.com/ticket/123',
          helpText: 'Optional link to related external resource',
          isActive: true,
          createdAt: now,
          updatedAt: now,
        },
        {
          id: 'field-reviewer',
          name: 'reviewer',
          label: 'Code Reviewer',
          type: 'user_picker',
          required: false,
          description: 'Developer assigned to review this task',
          helpText: 'Select team member to review code',
          isActive: true,
          createdAt: now,
          updatedAt: now,
        },
      ],
      createdAt: now,
      updatedAt: now,
      createdBy: 'system',
      isActive: true,
    },

    // Template 2: Publishing Tasks
    {
      id: 'template-publishing-tasks',
      entityType: 'task',
      isTemplate: true,
      name: 'Publishing Tasks',
      description: 'Fields for content and publishing workflow tasks',
      fields: [
        {
          id: 'field-publication',
          name: 'publication',
          label: 'Publication',
          type: 'select',
          required: false,
          description: 'Target publication',
          options: [
            { value: 'magazine-a', label: 'Magazine A' },
            { value: 'magazine-b', label: 'Magazine B' },
            { value: 'digital', label: 'Digital' },
            { value: 'special', label: 'Special Edition' },
          ],
          isActive: true,
          createdAt: now,
          updatedAt: now,
        },
        {
          id: 'field-word-count',
          name: 'wordCount',
          label: 'Word Count',
          type: 'number',
          required: false,
          description: 'Target or actual word count',
          validation: {
            min: 0,
            message: 'Word count must be positive',
          },
          isActive: true,
          createdAt: now,
          updatedAt: now,
        },
        {
          id: 'field-deadline-type',
          name: 'deadlineType',
          label: 'Deadline Type',
          type: 'select',
          required: false,
          description: 'Type of deadline',
          options: [
            { value: 'soft', label: 'Soft Deadline' },
            { value: 'hard', label: 'Hard Deadline' },
            { value: 'print', label: 'Print Deadline' },
          ],
          isActive: true,
          createdAt: now,
          updatedAt: now,
        },
      ],
      createdAt: now,
      updatedAt: now,
      createdBy: 'system',
      isActive: true,
    },
  ];
};













