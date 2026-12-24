class ProjectsController < ApplicationController
  def index
    render json: Project.order(pinned: :desc, name: :asc), methods: [:progress]
  end

  def pin
    project = Project.find(params[:id])
    project.update!(pinned: !project.pinned?)
    render json: project
  end

end
