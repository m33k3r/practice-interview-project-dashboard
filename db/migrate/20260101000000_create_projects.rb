class CreateProjects < ActiveRecord::Migration[8.1]
  def change
    create_table :projects do |t|
      t.string :name, null: false
      t.string :lead, null: false
      t.boolean :pinned, null: false
      t.timestamps
    end
    create_table :milestones do |t|
      t.references :project, null: false, foreign_key: true
      t.string :name, null: false
      t.boolean :done, null: false
    end
  end
end
