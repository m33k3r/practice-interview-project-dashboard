class Project < ApplicationRecord
  has_many :milestones, dependent: :destroy
  validates :name, :lead, presence: true

  def progress
    total = milestones.count
    completed = milestones.where(done: true).count
    { total: total, completed: completed }
  end
end
