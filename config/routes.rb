Rails.application.routes.draw do
  scope :api do
    resources :projects, only: [:index] do
      patch :pin, on: :member
    end

  end
end
